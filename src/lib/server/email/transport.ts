import nodemailer, { type Transporter } from 'nodemailer';

// One transport for every email the app sends. EMAIL_TRANSPORT=log swaps
// SMTP for nodemailer's JSON transport — messages are rendered and "sent"
// end-to-end (useful for local testing) but nothing leaves the machine.

let cached: Transporter | null = null;

export function emailTransportMode(): 'smtp' | 'log' {
  return process.env.EMAIL_TRANSPORT === 'log' ? 'log' : 'smtp';
}

export function getTransport(): Transporter {
  if (cached) return cached;
  if (emailTransportMode() === 'log') {
    cached = nodemailer.createTransport({ jsonTransport: true });
  } else {
    cached = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.titan.email',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      // Fail fast instead of hanging a request/job on a dead SMTP host.
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 30_000,
    });
  }
  return cached;
}

/** True when the app can actually hand a message to a mail server. */
export function emailConfigured(): boolean {
  if (emailTransportMode() === 'log') return true;
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

/** The authenticated mailbox every message is sent from. */
export function senderMailbox(): string {
  return process.env.SMTP_USER || 'no-reply@vareweb.com';
}

/** The company inbox. It receives every team alert, whatever else is configured. */
export const DEFAULT_PRIMARY_ALERT_EMAIL = 'contact@vareweb.com';

/** Primary alert inbox (PRIMARY_ALERT_EMAIL overrides the default). */
export function primaryAlertEmail(): string {
  const fromEnv = process.env.PRIMARY_ALERT_EMAIL?.trim();
  return fromEnv && isSingleSafeAddress(fromEnv) ? fromEnv : DEFAULT_PRIMARY_ALERT_EMAIL;
}

/** Domain for our own Message-IDs (keeps them stable across retries). */
export function messageIdDomain(): string {
  const at = senderMailbox().split('@')[1];
  return at || 'vareweb.com';
}

/** Header values must be a single line — stops CR/LF header injection. */
export function headerSafe(value: string, max = 200): string {
  return value
    .replace(/[\r\n\u2028\u2029]+/g, ' ')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, max);
}

/** Basic RFC-shaped address check plus "exactly one recipient" — no commas, semicolons or line breaks. */
export function isSingleSafeAddress(address: string): boolean {
  if (!address || address.length > 254) return false;
  if (/[\r\n,;<>"\s]/.test(address)) return false;
  return /^[^@]+@[^@]+\.[^@]+$/.test(address);
}
