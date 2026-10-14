import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { runJobNow } from '@/lib/server/jobs/runner';

// "Run scheduler now" — same idempotent, DB-locked job the background
// scheduler runs hourly.
export const POST = withErrorHandling(async () => {
  const result = await runJobNow('promo.schedule', 'manual');
  if (result.status === 'locked') {
    return noStoreJson({ ok: false, error: 'The scheduler is already running — try again in a moment.' }, { status: 409 });
  }
  return noStoreJson({ ok: result.status === 'success', result }, { status: result.status === 'success' ? 200 : 500 });
});
