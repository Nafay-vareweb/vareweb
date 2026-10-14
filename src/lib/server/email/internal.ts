import { describeLeadPayload, formatFieldValue, leadCompany, LEAD_TYPE_META, type LeadTypeId } from '@/lib/leads';
import type { EmailSettings } from '@/lib/server/settings';
import { renderEmailLayout, escapeHtml } from '@/lib/server/email/layout';
import { brandingFromSettings, firstNameOf, type RenderedEmail } from '@/lib/server/email/templates';
import { headerSafe } from '@/lib/server/email/transport';

const P = "margin:0 0 16px 0;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:15px;line-height:24px;color:#3f3f46;";

export interface InternalLeadInput {
  id: string;
  type: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  payload: Record<string, unknown>;
  createdAt: Date;
}

/**
 * The team's "new submission" alert. Unlike the confirmation sent to the
 * visitor, this one carries every submitted field verbatim (escaped) — it
 * only ever goes to the internal inbox. Reply-To is set to the submitter by
 * the caller so the team can answer straight from their mail client.
 */
export function renderInternalLeadEmail(lead: InternalLeadInput, settings: EmailSettings): RenderedEmail {
  const meta = LEAD_TYPE_META[lead.type as LeadTypeId];
  const formName = meta?.formName ?? 'Form submission';
  const { fields, messages, sourceUrl } = describeLeadPayload(lead);
  const fullName = lead.name || formatFieldValue(lead.payload.fullName) || '';
  const company = leadCompany(lead);

  const rows: Array<[string, string]> = [];
  if (fullName) rows.push(['Name', fullName]);
  if (lead.email) rows.push(['Email', lead.email]);
  if (lead.phone) rows.push(['Phone', lead.phone]);
  if (company) rows.push(['Company', company]);
  for (const f of fields) rows.push([f.label, f.value]);
  for (const m of messages) rows.push([m.label, m.value]);
  if (sourceUrl) rows.push(['Submitted from', sourceUrl]);
  rows.push([
    'Received',
    lead.createdAt.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Chicago' }) + ' (Central)',
  ]);

  const websiteUrl = settings.websiteUrl.replace(/\/+$/, '');
  const who = fullName || lead.email || 'Someone';
  const bodyText = lead.email
    ? `${who} just submitted the ${formName.toLowerCase()}. Reply to this email to respond to ${firstNameOf(fullName)} directly.`
    : `${who} just submitted the ${formName.toLowerCase()}.`;

  const { html, text } = renderEmailLayout({
    branding: brandingFromSettings(settings),
    preheader: `${who} · ${formName}`,
    label: 'New submission',
    heading: `New ${formName.toLowerCase()}`,
    bodyHtml: `<p style="${P}">${escapeHtml(bodyText)}</p>`,
    bodyText,
    summary: { title: 'Submission details', rows },
    cta: { label: 'Open in admin', url: `${websiteUrl}/admin/leads?lead=${encodeURIComponent(lead.id)}` },
    signoff: null,
    footerNote: 'Internal notification for the Vareweb team.',
  });

  return { subject: headerSafe(`New ${formName}: ${who}`), html, text };
}
