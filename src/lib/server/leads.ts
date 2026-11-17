import { createHash } from 'crypto';
import { after, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { LeadType } from '@/generated/prisma/enums';
import type { Prisma } from '@/generated/prisma/client';
import { sendToGHL } from '@/lib/server/ghl';
import { sendNotificationEmail } from '@/lib/email';
import { getClientIp, getClientUserAgent } from '@/lib/server/http';
import { FORM_IP_RULE, clientKey, rateLimit } from '@/lib/server/rateLimit';
import { isUniqueViolation } from '@/lib/server/prismaErrors';
import { INTERNAL_PAYLOAD_KEYS, formatFieldValue } from '@/lib/leads';
import { phoneDigits } from '@/lib/validation';
import { deliverEmails } from '@/lib/server/email/outbox';
import { getEmailSettingsSafe, internalRecipients, queueLeadEmails } from '@/lib/server/email/leadEmails';
import { renderInternalLeadEmail } from '@/lib/server/email/internal';
import { enrollNewsletterSignup } from '@/lib/server/newsletter/subscribers';

export interface SubmitLeadInput {
  type: LeadType;
  name?: string;
  email?: string;
  phone?: string;
  payload: Record<string, unknown>;
}

const DEDUPE_WINDOW_MS = 10 * 60_000;
const MAX_PAYLOAD_KEYS = 60;
const MAX_FIELD_CHARS = 10_000;

export type SubmitLeadResult = { ok: boolean; error?: string; status?: number };

/** Rejects payloads no real form produces: too many fields, huge or deeply nested values. */
function payloadProblem(payload: Record<string, unknown>): string | null {
  const entries = Object.entries(payload);
  if (entries.length > MAX_PAYLOAD_KEYS) return 'Too many fields.';
  for (const [key, value] of entries) {
    if (key.length > 100) return 'Invalid field name.';
    if (typeof value === 'string' && value.length > MAX_FIELD_CHARS) return 'One of the answers is too long.';
    if (value && typeof value === 'object' && JSON.stringify(value).length > MAX_FIELD_CHARS) return 'One of the answers is too long.';
  }
  return null;
}

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value as Record<string, unknown>)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableStringify((value as Record<string, unknown>)[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

/**
 * Same form + same person + same answers = same hash. Tracking ids
 * (event_id, fbp, page URL, IP) are excluded — they differ between a
 * double-click's two requests even though the submission is identical.
 */
export function submissionHash(type: string, email: string | undefined, payload: Record<string, unknown>): string {
  const fields: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(payload)) {
    if (!INTERNAL_PAYLOAD_KEYS.has(k)) fields[k] = typeof v === 'string' ? v.trim() : v;
  }
  return createHash('sha256')
    .update(stableStringify({ type, email: (email ?? '').trim().toLowerCase(), fields }))
    .digest('hex');
}

/** Lowercased text the Leads search matches against. */
export function buildSearchText(input: { name?: string | null; email?: string | null; phone?: string | null; payload: Record<string, unknown> }): string {
  const p = input.payload;
  const parts = [
    input.name,
    input.email,
    input.phone,
    p.fullName,
    p.company,
    p.business,
    p.serviceType,
    p.position,
    p.selectedPackage,
    p.message,
    p.businessDescription,
    p.existingWebsite,
    p.coverLetter,
    p.skills,
  ]
    .map(formatFieldValue)
    .filter(Boolean);
  // Phones are stored formatted ("+1 (214) 234-5678"); also index the bare
  // digits so searching "2142345678" or "234-5678" style fragments still hits.
  const digits = phoneDigits(input.phone);
  if (digits.length >= 7) parts.push(digits);
  return parts.join(' • ').toLowerCase().slice(0, 4000);
}

/**
 * Single entry point for every public form route:
 *  1. ignores an identical re-submission within 10 minutes (double click,
 *     client retry) — no second lead, no second email;
 *  2. persists the submission as a Lead first, so it's never lost even if
 *     GoHighLevel or SMTP is down;
 *  3. queues the internal alert + the form's own confirmation email in the
 *     outbox and delivers them (and the GHL forward) after the response is
 *     sent, so the visitor never waits on a mail server. Anything that
 *     fails is retried by the background job.
 */
export async function submitLead(input: SubmitLeadInput, req?: NextRequest): Promise<SubmitLeadResult> {
  const problem = payloadProblem(input.payload);
  if (problem) return { ok: false, error: problem, status: 400 };
  const ipKey = req ? clientKey(req) : null;
  if (ipKey) {
    const limit = await rateLimit(FORM_IP_RULE, ipKey);
    if (!limit.allowed) {
      return { ok: false, error: 'Too many submissions from your network. Please try again in a few minutes.', status: 429 };
    }
  }

  const enrichedPayload = {
    ...input.payload,
    ...(req ? { client_ip_address: getClientIp(req), client_user_agent: getClientUserAgent(req) } : {}),
  };

  const dedupeHash = submissionHash(input.type, input.email, input.payload);
  const dedupeBucket = Math.floor(Date.now() / DEDUPE_WINDOW_MS);

  let lead: { id: string; createdAt: Date } | null = null;
  try {
    const existing = await prisma.lead.findFirst({
      where: { dedupeHash, dedupeBucket: { in: [dedupeBucket, dedupeBucket - 1] } },
      select: { id: true },
    });
    if (existing) {
      console.info(`[leads] identical ${input.type} submission ignored (matches ${existing.id})`);
      return { ok: true };
    }

    lead = await prisma.lead.create({
      data: {
        type: input.type,
        name: input.name,
        email: input.email,
        phone: input.phone,
        payload: enrichedPayload as Prisma.InputJsonValue,
        searchText: buildSearchText({ name: input.name, email: input.email, phone: input.phone, payload: input.payload }),
        dedupeHash,
        dedupeBucket,
      },
      select: { id: true, createdAt: true },
    });
  } catch (err) {
    if (isUniqueViolation(err)) {
      // A concurrent identical request won the insert race.
      console.info(`[leads] concurrent duplicate ${input.type} submission ignored`);
      return { ok: true };
    }
    console.error('[leads] failed to persist submission', err);
  }

  if (lead) {
    const persisted = lead;
    let emailIds: string[] = [];
    try {
      emailIds = await queueLeadEmails({
        id: persisted.id,
        type: input.type,
        name: input.name ?? null,
        email: input.email ?? null,
        phone: input.phone ?? null,
        payload: input.payload,
        createdAt: persisted.createdAt,
      });
    } catch (err) {
      console.error('[leads] failed to queue emails for', persisted.id, err);
    }

    // Separate from queueLeadEmails' own one-off "you're subscribed"
    // auto-reply (left running until an admin disables it via the
    // Automated Emails toggle) — this starts the double opt-in + drip
    // sequence. Folded into the same emailIds/after() so GHL-sync timing
    // is unaffected.
    if (input.type === LeadType.NEWSLETTER && input.email) {
      try {
        const { queuedEmailId } = await enrollNewsletterSignup({ leadId: persisted.id, email: input.email, name: input.name ?? null });
        if (queuedEmailId) emailIds.push(queuedEmailId);
      } catch (err) {
        console.error('[leads] failed to enroll newsletter subscriber for', persisted.id, err);
      }
    }

    after(async () => {
      const [ghl] = await Promise.allSettled([sendToGHL(enrichedPayload), deliverEmails(emailIds)]);
      const ghlSynced = ghl.status === 'fulfilled' && ghl.value === true;
      if (ghlSynced) {
        await prisma.lead.updateMany({ where: { id: persisted.id }, data: { ghlSynced: true } }).catch((err) => {
          console.error('[leads] failed to record GHL sync', err);
        });
      }
    });
    return { ok: true };
  }

  // Database unavailable: last-resort direct delivery so the submission
  // still reaches the team (no confirmation email — it can't be tracked).
  const settings = await getEmailSettingsSafe();
  const internal = renderInternalLeadEmail(
    { id: 'unsaved', type: input.type, name: input.name ?? null, email: input.email ?? null, phone: input.phone ?? null, payload: input.payload, createdAt: new Date() },
    settings
  );
  const [ghlResult, ...emailResults] = await Promise.allSettled([
    sendToGHL(enrichedPayload),
    ...internalRecipients(settings).map((to) =>
      sendNotificationEmail({ subject: `[Not saved to database] ${internal.subject}`, html: internal.html, to })
    ),
  ]);
  const ghlSynced = ghlResult.status === 'fulfilled' && ghlResult.value === true;
  const emailSent = emailResults.some((r) => r.status === 'fulfilled' && r.value === true);
  if (!ghlSynced && !emailSent) {
    return { ok: false, error: 'Submission failed. Please try again.' };
  }
  return { ok: true };
}

export { LeadType };
