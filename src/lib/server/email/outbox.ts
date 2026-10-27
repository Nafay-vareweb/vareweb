import { prisma } from '@/lib/prisma';
import { isUniqueViolation } from '@/lib/server/prismaErrors';
import {
  emailConfigured,
  emailTransportMode,
  getTransport,
  headerSafe,
  isSingleSafeAddress,
  messageIdDomain,
  senderMailbox,
} from '@/lib/server/email/transport';

// Email outbox. Every message is rendered once and stored before any send
// attempt, so: nothing is lost if SMTP is down, a retry resends exactly the
// same content, and the admin can see what happened to each message.
//
// Duplicate protection, in layers:
//  1. dedupeKey (unique) — one message per lead per purpose, ever.
//  2. Atomic claim — a row is only sent by whoever flips it to SENDING.
//  3. Retries only when the failure proves the message was NOT accepted
//     (4xx deferral, or a failure before the message body was sent).
//     An ambiguous failure, or a crash mid-send, is marked FAILED and left
//     for a person to resend, rather than risking a second copy.
//  4. A stable Message-ID per row, so receiving servers can collapse a
//     duplicate if one ever slips through.

export type EmailKind = 'AUTO_REPLY' | 'INTERNAL' | 'TEST' | 'NEWSLETTER';
export type EmailStatus = 'PENDING' | 'SENDING' | 'RETRY' | 'ACCEPTED' | 'FAILED' | 'SKIPPED';

const CLAIM_LEASE_MS = 2 * 60_000;
const RETRY_BACKOFF_MS = [2 * 60_000, 15 * 60_000, 60 * 60_000];
/** Max confirmation emails one address can receive per 24h, across all forms. */
const AUTO_REPLY_DAILY_LIMIT = 3;

export interface QueueEmailInput {
  kind: EmailKind;
  templateKey?: string | null;
  leadId?: string | null;
  newsletterSubscriberId?: string | null;
  to: string;
  toName?: string | null;
  replyTo?: string | null;
  subject: string;
  html: string;
  text: string;
  dedupeKey?: string | null;
  maxAttempts?: number;
  /** Per-message header overrides (e.g. List-Unsubscribe/List-Unsubscribe-Post). */
  headers?: Record<string, string> | null;
}

export async function queueEmail(input: QueueEmailInput): Promise<{ id: string; duplicate: boolean; status: EmailStatus }> {
  const to = input.to.trim();
  let status: EmailStatus = 'PENDING';
  let lastError: string | null = null;

  if (!isSingleSafeAddress(to)) {
    status = 'SKIPPED';
    lastError = 'Invalid recipient address.';
  } else if (input.kind === 'AUTO_REPLY') {
    const recent = await prisma.emailLog.count({
      where: {
        kind: 'AUTO_REPLY',
        toAddress: to,
        createdAt: { gte: new Date(Date.now() - 24 * 60 * 60_000) },
        status: { in: ['PENDING', 'SENDING', 'RETRY', 'ACCEPTED'] },
      },
    });
    if (recent >= AUTO_REPLY_DAILY_LIMIT) {
      status = 'SKIPPED';
      lastError = `Not sent: this address already received ${recent} confirmation emails in the last 24 hours (abuse protection).`;
    }
  }

  const replyTo = input.replyTo && isSingleSafeAddress(input.replyTo.trim()) ? input.replyTo.trim() : null;

  try {
    const row = await prisma.emailLog.create({
      data: {
        kind: input.kind,
        templateKey: input.templateKey ?? null,
        leadId: input.leadId ?? null,
        newsletterSubscriberId: input.newsletterSubscriberId ?? null,
        toAddress: to.slice(0, 191),
        toName: input.toName ? headerSafe(input.toName, 120) : null,
        replyTo,
        subject: headerSafe(input.subject, 200),
        html: input.html,
        text: input.text,
        status,
        lastError,
        maxAttempts: input.maxAttempts ?? 3,
        dedupeKey: input.dedupeKey ?? null,
        ...(input.headers ? { headers: input.headers } : {}),
      },
      select: { id: true, status: true },
    });
    return { id: row.id, duplicate: false, status: row.status as EmailStatus };
  } catch (err) {
    if (input.dedupeKey && isUniqueViolation(err)) {
      const existing = await prisma.emailLog.findUnique({ where: { dedupeKey: input.dedupeKey }, select: { id: true, status: true } });
      if (existing) return { id: existing.id, duplicate: true, status: existing.status as EmailStatus };
    }
    throw err;
  }
}

interface SmtpErrorLike {
  code?: string;
  responseCode?: number;
  command?: string;
  response?: string;
  message?: string;
}

const PRE_DATA_COMMANDS = ['CONN', 'EHLO', 'HELO', 'LHLO', 'STARTTLS', 'AUTH', 'MAIL', 'RCPT'];
const CONNECTION_CODES = ['ECONNECTION', 'ETIMEDOUT', 'ESOCKET', 'EDNS', 'ECONNREFUSED', 'ECONNRESET', 'ETLS'];

/** Decides whether a failed send can be retried without risking a duplicate. */
export function classifySendError(err: unknown): { retryable: boolean; ambiguous: boolean; message: string; response: string | null } {
  const e = (err ?? {}) as SmtpErrorLike;
  const message = (e.message || String(err)).slice(0, 1000);
  const response = e.response ? String(e.response).slice(0, 1000) : null;
  const command = (e.command || '').toUpperCase();

  if (typeof e.responseCode === 'number') {
    // The server answered: 4xx = "try later", nothing was accepted.
    // 5xx = permanent rejection (bad address, policy) — retrying won't help.
    return { retryable: e.responseCode >= 400 && e.responseCode < 500, ambiguous: false, message, response };
  }
  if (e.code === 'EAUTH' || e.code === 'EENVELOPE' || e.code === 'EMESSAGE') {
    return { retryable: false, ambiguous: false, message, response };
  }
  if (command && PRE_DATA_COMMANDS.some((c) => command.startsWith(c))) {
    return { retryable: true, ambiguous: false, message, response };
  }
  if (!command && e.code && CONNECTION_CODES.includes(e.code)) {
    return { retryable: true, ambiguous: false, message, response };
  }
  // Failed during/after the message body (or at an unknown stage): the
  // server may already have it. Don't auto-retry.
  return { retryable: false, ambiguous: true, message, response };
}

export interface DeliveryResult {
  id: string;
  status: EmailStatus | 'NOT_CLAIMED';
  error?: string;
}

/** Attempts one queued email. Safe to call concurrently for the same id. */
export async function deliverEmail(id: string): Promise<DeliveryResult> {
  const now = new Date();
  const claim = await prisma.emailLog.updateMany({
    where: {
      id,
      status: { in: ['PENDING', 'RETRY'] },
      OR: [{ lockedUntil: null }, { lockedUntil: { lt: now } }],
      AND: [{ OR: [{ nextAttemptAt: null }, { nextAttemptAt: { lte: now } }] }],
    },
    data: { status: 'SENDING', lockedUntil: new Date(now.getTime() + CLAIM_LEASE_MS), attempts: { increment: 1 } },
  });
  if (claim.count === 0) return { id, status: 'NOT_CLAIMED' };

  const row = await prisma.emailLog.findUnique({ where: { id } });
  if (!row) return { id, status: 'NOT_CLAIMED' };

  if (!emailConfigured()) {
    await prisma.emailLog.update({
      where: { id },
      data: { status: 'SKIPPED', lockedUntil: null, lastError: 'Email is not configured on the server (SMTP_USER / SMTP_PASS missing).' },
    });
    console.warn(`[email] ${id} skipped: SMTP not configured`);
    return { id, status: 'SKIPPED', error: 'SMTP not configured' };
  }

  const fromName = row.kind === 'INTERNAL' ? 'Vareweb Notifications' : await senderDisplayName();

  try {
    const info = await getTransport().sendMail({
      from: { name: headerSafe(fromName, 80), address: senderMailbox() },
      to: row.toName ? { name: row.toName, address: row.toAddress } : row.toAddress,
      ...(row.replyTo ? { replyTo: row.replyTo } : {}),
      subject: headerSafe(row.subject, 200),
      html: row.html,
      text: row.text,
      messageId: `<${row.id}@${messageIdDomain()}>`,
      headers: {
        'X-Vareweb-Email-Id': row.id,
        // RFC 3834: marks the message as machine-generated (it answers a
        // web form, not an email), so vacation auto-responders don't reply
        // to it — prevents mail loops.
        ...(row.kind === 'AUTO_REPLY' ? { 'Auto-Submitted': 'auto-generated' } : {}),
        // Per-message overrides queued alongside the row (e.g. List-Unsubscribe
        // / List-Unsubscribe-Post for NEWSLETTER kind) — sanitized the same way
        // as every other header value, since this came from a JSON column.
        ...(row.headers && typeof row.headers === 'object' && !Array.isArray(row.headers)
          ? Object.fromEntries(
              Object.entries(row.headers as Record<string, unknown>)
                .filter(([, v]) => typeof v === 'string')
                .map(([k, v]) => [k, headerSafe(v as string, 500)])
            )
          : {}),
      },
    });

    const accepted = Array.isArray(info.accepted) ? info.accepted.length : 0;
    const rejected = Array.isArray(info.rejected) ? info.rejected.length : 0;
    if (emailTransportMode() === 'smtp' && accepted === 0 && rejected > 0) {
      throw Object.assign(new Error('Recipient rejected by the mail server.'), { responseCode: 550, response: info.response });
    }

    await prisma.emailLog.update({
      where: { id },
      data: {
        status: 'ACCEPTED',
        acceptedAt: new Date(),
        lockedUntil: null,
        lastError: null,
        providerMessageId: info.messageId ? String(info.messageId).slice(0, 191) : null,
        providerResponse: (emailTransportMode() === 'log' ? 'Logged locally (EMAIL_TRANSPORT=log) — not sent.' : String(info.response ?? '')).slice(0, 1000),
      },
    });
    if (row.kind === 'INTERNAL' && row.leadId) {
      await prisma.lead.updateMany({ where: { id: row.leadId }, data: { emailSent: true } });
    }
    console.info(`[email] ${id} accepted (${row.kind}${row.templateKey ? ` ${row.templateKey}` : ''}) → ${row.toAddress}`);
    return { id, status: 'ACCEPTED' };
  } catch (err) {
    const c = classifySendError(err);
    const attempts = row.attempts; // already incremented by the claim
    const canRetry = c.retryable && attempts < row.maxAttempts;
    const note = c.ambiguous
      ? ' — the mail server may have received it, so it was not retried automatically (use Resend if it never arrived).'
      : canRetry
        ? ` — will retry (attempt ${attempts + 1} of ${row.maxAttempts}).`
        : '';
    await prisma.emailLog.update({
      where: { id },
      data: {
        status: canRetry ? 'RETRY' : 'FAILED',
        lockedUntil: null,
        nextAttemptAt: canRetry ? new Date(Date.now() + RETRY_BACKOFF_MS[Math.min(attempts - 1, RETRY_BACKOFF_MS.length - 1)]) : null,
        lastError: `${c.message}${note}`.slice(0, 2000),
        providerResponse: c.response,
      },
    });
    console.error(`[email] ${id} ${canRetry ? 'deferred' : 'failed'}: ${c.message}`);
    return { id, status: canRetry ? 'RETRY' : 'FAILED', error: c.message };
  }
}

let cachedFromName: { value: string; at: number } | null = null;

async function senderDisplayName(): Promise<string> {
  if (cachedFromName && Date.now() - cachedFromName.at < 60_000) return cachedFromName.value;
  try {
    const { getSetting } = await import('@/lib/server/settings');
    const settings = await getSetting('email');
    cachedFromName = { value: settings.fromName, at: Date.now() };
    return settings.fromName;
  } catch {
    return 'Vareweb';
  }
}

export async function deliverEmails(ids: string[]): Promise<DeliveryResult[]> {
  const results: DeliveryResult[] = [];
  for (const id of ids) {
    try {
      results.push(await deliverEmail(id));
    } catch (err) {
      console.error(`[email] delivery of ${id} threw`, err);
      results.push({ id, status: 'FAILED', error: err instanceof Error ? err.message : String(err) });
    }
  }
  return results;
}

/**
 * The background job: sends due PENDING/RETRY messages and closes out any
 * message whose sender crashed mid-send (marked FAILED, never auto-resent).
 */
export async function processEmailQueue(limit = 25) {
  const now = new Date();
  const interrupted = await prisma.emailLog.updateMany({
    where: { status: 'SENDING', lockedUntil: { lt: now } },
    data: {
      status: 'FAILED',
      lockedUntil: null,
      lastError: 'Interrupted while sending (server restart or crash). Not retried automatically to avoid a duplicate — use Resend if it never arrived.',
    },
  });

  const due = await prisma.emailLog.findMany({
    where: {
      status: { in: ['PENDING', 'RETRY'] },
      OR: [{ nextAttemptAt: null }, { nextAttemptAt: { lte: now } }],
    },
    orderBy: { createdAt: 'asc' },
    take: limit,
    select: { id: true },
  });

  const results = await deliverEmails(due.map((d) => d.id));
  const summary = {
    interrupted: interrupted.count,
    attempted: results.filter((r) => r.status !== 'NOT_CLAIMED').length,
    accepted: results.filter((r) => r.status === 'ACCEPTED').length,
    retrying: results.filter((r) => r.status === 'RETRY').length,
    failed: results.filter((r) => r.status === 'FAILED').length,
    skipped: results.filter((r) => r.status === 'SKIPPED').length,
  };
  return summary;
}

/**
 * Manual "Resend" from the admin log: a new outbox row with the same
 * content (the original keeps its history), delivered immediately.
 */
export async function resendEmail(id: string): Promise<DeliveryResult> {
  const original = await prisma.emailLog.findUnique({ where: { id } });
  if (!original) throw new Error('Email not found.');
  const copy = await prisma.emailLog.create({
    data: {
      kind: original.kind,
      templateKey: original.templateKey,
      leadId: original.leadId,
      newsletterSubscriberId: original.newsletterSubscriberId,
      toAddress: original.toAddress,
      toName: original.toName,
      replyTo: original.replyTo,
      subject: original.subject,
      html: original.html,
      text: original.text,
      status: 'PENDING',
      maxAttempts: original.maxAttempts,
      ...(original.headers !== null && original.headers !== undefined ? { headers: original.headers } : {}),
    },
    select: { id: true },
  });
  return deliverEmail(copy.id);
}

/** Retention: drop message bodies (personal data) after `days`; keep the log row. */
export async function purgeOldEmailBodies(days = 90) {
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60_000);
  const { count } = await prisma.emailLog.updateMany({
    where: { createdAt: { lt: cutoff }, NOT: { html: '' } },
    data: { html: '', text: '' },
  });
  return count;
}
