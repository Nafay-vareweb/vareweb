import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { unsubscribe } from '@/lib/server/newsletter/subscribers';

// POST only, deliberately no GET handler — a link-scanner's GET 405s and
// mutates nothing. This single endpoint serves two callers: the mail
// client's one-click List-Unsubscribe-Post (no page view at all) and the
// button click on /newsletter/unsubscribe (the human-facing confirm page).
// Idempotent either way.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const token = req.nextUrl.searchParams.get('token') ?? '';
  if (!token) return noStoreJson({ ok: false, error: 'Missing token.' }, { status: 400 });
  const result = await unsubscribe(token);
  if (!result.ok) return noStoreJson({ ok: false, error: 'Invalid or expired unsubscribe link.' }, { status: 404 });
  return noStoreJson({ ok: true, already: result.already, email: result.email });
});
