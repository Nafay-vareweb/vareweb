import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { NEWSLETTER_ROLES } from '@/lib/roles';
import { createIssue, listIssues } from '@/lib/server/newsletter/handlers';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, NEWSLETTER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const url = new URL(req.url);
  return noStoreJson({ ok: true, issues: await listIssues({ includeSent: url.searchParams.get('includeSent') === 'true' }) });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, NEWSLETTER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const result = await createIssue(await req.json().catch(() => null), { type: 'EMPLOYEE', id: access.employee.id, name: access.employee.name });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data }, { status: result.status ?? 200 });
});
