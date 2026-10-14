import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { runJobNow } from '@/lib/server/jobs/runner';

// "Process queue now": the same DB-locked job the scheduler runs every minute.
export const POST = withErrorHandling(async () => {
  const result = await runJobNow('email.queue', 'manual');
  if (result.status === 'locked') {
    return noStoreJson({ ok: true, result, note: 'The queue is already being processed.' });
  }
  return noStoreJson({ ok: result.status === 'success', result }, { status: result.status === 'success' ? 200 : 500 });
});
