import { getSetting, emailSettingsSchema, type EmailSettings } from '@/lib/server/settings';
import { queueEmail } from '@/lib/server/email/outbox';
import { renderInternalLeadEmail, type InternalLeadInput } from '@/lib/server/email/internal';
import { getEffectiveTemplate, renderAutoReply, templateKeyForLead, templateVarsForLead } from '@/lib/server/email/templates';
import { createHash } from 'node:crypto';
import { isSingleSafeAddress, primaryAlertEmail } from '@/lib/server/email/transport';

/** Email settings, or the built-in defaults if the database can't be read. */
export async function getEmailSettingsSafe(): Promise<EmailSettings> {
  try {
    return await getSetting('email');
  } catch (err) {
    console.error('[email] could not load email settings — using defaults', err);
    return emailSettingsSchema.parse({});
  }
}

/**
 * Who gets the team alert for a new submission: the primary inbox
 * (contact@vareweb.com) always, then every extra address from Settings →
 * Team alerts. Case-insensitive de-duplication, so listing the primary
 * there too never sends it twice.
 */
export function internalRecipients(settings: Pick<EmailSettings, 'internalRecipients'>): string[] {
  const primary = primaryAlertEmail();
  const seen = new Set([primary.toLowerCase()]);
  const list = [primary];
  for (const raw of settings.internalRecipients) {
    const address = raw.trim();
    const key = address.toLowerCase();
    if (!address || seen.has(key) || !isSingleSafeAddress(address)) continue;
    seen.add(key);
    list.push(address);
  }
  return list;
}

/** Extra recipients as stored: primary removed, duplicates dropped. */
export function normalizeExtraRecipients(addresses: string[]): string[] {
  return internalRecipients({ internalRecipients: addresses }).slice(1);
}

function recipientKey(address: string): string {
  return createHash('sha256').update(address.toLowerCase()).digest('hex').slice(0, 16);
}

/**
 * Queues every email a new submission triggers: the internal team alert
 * (to each configured recipient) and the form-specific confirmation to the
 * person who submitted it. Idempotent per lead via dedupe keys, so running
 * it twice for the same lead never produces a second email. Returns the
 * outbox ids that still need delivering.
 */
export async function queueLeadEmails(lead: InternalLeadInput): Promise<string[]> {
  const settings = await getEmailSettingsSafe();
  const ids: string[] = [];
  const submitterEmail = lead.email && isSingleSafeAddress(lead.email) ? lead.email : null;

  const internal = renderInternalLeadEmail(lead, settings);
  const recipients = internalRecipients(settings);
  for (let i = 0; i < recipients.length; i++) {
    const queued = await queueEmail({
      kind: 'INTERNAL',
      leadId: lead.id,
      to: recipients[i],
      replyTo: submitterEmail,
      subject: internal.subject,
      html: internal.html,
      text: internal.text,
      // Keyed by address, not position, so a settings change between two
      // runs for the same lead can never skip or repeat someone.
      dedupeKey: `lead:${lead.id}:internal:${recipientKey(recipients[i])}`,
    });
    if (!queued.duplicate && queued.status === 'PENDING') ids.push(queued.id);
  }

  if (settings.autoRepliesEnabled && submitterEmail) {
    const key = templateKeyForLead(lead.type, lead.payload);
    if (key) {
      const template = await getEffectiveTemplate(key);
      if (template.enabled) {
        const vars = templateVarsForLead(lead, settings);
        const rendered = renderAutoReply(template.definition, template.content, vars, settings);
        const queued = await queueEmail({
          kind: 'AUTO_REPLY',
          templateKey: key,
          leadId: lead.id,
          to: submitterEmail,
          toName: vars.name && vars.name !== 'there' ? vars.name : null,
          replyTo: settings.replyTo || null,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
          dedupeKey: `lead:${lead.id}:auto`,
        });
        if (!queued.duplicate && queued.status === 'PENDING') ids.push(queued.id);
      }
    }
  }

  return ids;
}
