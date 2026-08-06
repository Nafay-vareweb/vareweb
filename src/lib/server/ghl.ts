const GHL_WEBHOOK_URL = process.env.GHL_WEBHOOK_URL;

/**
 * Forwards a lead payload to the GoHighLevel webhook. Server-only — the
 * webhook URL is no longer shipped to the browser (see formHandlers.ts).
 *
 * Every payload also carries Meta Conversions API match parameters —
 * `event_id`, `fbp`, `fbc`, `event_source_url` (attached client-side in
 * formHandlers.ts) and `client_ip_address`/`client_user_agent` (attached
 * server-side in leads.ts). Map these fields to the corresponding inputs on
 * the GHL workflow's "Facebook Conversions API" action so it fires a
 * properly-matched, deduped server-side event for every form submission.
 */
export async function sendToGHL(payload: Record<string, unknown>): Promise<boolean> {
  if (!GHL_WEBHOOK_URL) {
    console.warn('[ghl] GHL_WEBHOOK_URL is not set — skipping forward');
    return false;
  }

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(GHL_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) return true;
      console.error(`[ghl] webhook responded ${res.status} (attempt ${attempt})`);
    } catch (err) {
      console.error(`[ghl] webhook forward failed (attempt ${attempt})`, err);
    }
  }
  return false;
}
