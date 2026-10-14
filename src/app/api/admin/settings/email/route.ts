import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getSetting, parseSettingPatch, updateSetting, SettingValidationError } from '@/lib/server/settings';
import { getAdminActor } from '@/lib/server/auditLog';
import { normalizeExtraRecipients } from '@/lib/server/email/leadEmails';
import { primaryAlertEmail } from '@/lib/server/email/transport';

export const GET = withErrorHandling(async () => {
  return noStoreJson({ ok: true, settings: await getSetting('email') });
});

/**
 * The primary inbox always gets team alerts, so it never counts as an
 * "extra" recipient, and repeating an address (in any letter case) doesn't
 * either. Both are dropped before validation so they can't push a list of
 * 10 real extras over the limit. Anything else — including typos — is left
 * for validation to reject with a clear error rather than silently dropped.
 */
function withoutRedundantRecipients(body: unknown): unknown {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return body;
  const raw = (body as Record<string, unknown>).internalRecipients;
  if (!Array.isArray(raw)) return body;
  const primary = primaryAlertEmail().toLowerCase();
  const seen = new Set<string>();
  const kept: unknown[] = [];
  for (const entry of raw) {
    if (typeof entry !== 'string') {
      kept.push(entry);
      continue;
    }
    const key = entry.trim().toLowerCase();
    if (!key || key === primary || seen.has(key)) continue;
    seen.add(key);
    kept.push(entry);
  }
  return { ...(body as Record<string, unknown>), internalRecipients: kept };
}

// Sender identity and branding used by every automated email. SMTP
// credentials are NOT editable here — they stay in server environment
// variables and are never sent to the browser.
export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const parsed = parseSettingPatch('email', withoutRedundantRecipients(await req.json().catch(() => null)));
  if (!parsed.ok) {
    const error = parsed.error.startsWith('internalRecipients:')
      ? parsed.error.includes('expected array to have <=')
        ? 'Team alerts: up to 10 extra addresses.'
        : 'Team alerts: one of the addresses is not a valid email.'
      : parsed.error;
    return noStoreJson({ ok: false, error }, { status: 400 });
  }
  if (parsed.patch.internalRecipients) parsed.patch.internalRecipients = normalizeExtraRecipients(parsed.patch.internalRecipients);
  const actor = await getAdminActor(req);
  try {
    const settings = await updateSetting('email', parsed.patch, actor?.actorName);
    return noStoreJson({ ok: true, settings });
  } catch (err) {
    if (err instanceof SettingValidationError) return noStoreJson({ ok: false, error: err.message }, { status: 400 });
    throw err;
  }
});
