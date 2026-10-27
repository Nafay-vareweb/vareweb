import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { NEWSLETTER_ROLES } from '@/lib/roles';
import { runJobNow } from '@/lib/server/jobs/runner';

export const POST = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, NEWSLETTER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const result = await runJobNow('newsletter.sequencer', 'manual');
  if (result.status === 'locked') {
    return noStoreJson({ ok: false, error: 'The sequencer is already running — try again in a moment.' }, { status: 409 });
  }
  return noStoreJson({ ok: result.status === 'success', result }, { status: result.status === 'success' ? 200 : 500 });
});
