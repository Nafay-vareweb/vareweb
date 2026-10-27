import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { NEWSLETTER_ROLES } from '@/lib/roles';
import { reorderIssues } from '@/lib/server/newsletter/handlers';

export const POST = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, NEWSLETTER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const result = await reorderIssues(await req.json().catch(() => null));
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
