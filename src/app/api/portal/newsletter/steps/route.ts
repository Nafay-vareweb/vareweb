import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { NEWSLETTER_ROLES } from '@/lib/roles';
import { listSteps } from '@/lib/server/newsletter/handlers';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, NEWSLETTER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  return noStoreJson({ ok: true, steps: await listSteps() });
});
