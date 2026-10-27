import { randomBytes } from 'node:crypto';

// Plain random tokens stored on the row, same style as this codebase's other
// raw secrets (CRON_SECRET, Lead.dedupeHash) — no JWT needed since a DB
// lookup is already required to apply the action.
export function generateNewsletterToken(): string {
  return randomBytes(32).toString('base64url');
}
