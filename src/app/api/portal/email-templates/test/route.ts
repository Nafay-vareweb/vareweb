import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { EMAIL_TEMPLATE_ROLES } from '@/lib/roles';
import { sendTemplateTest } from '@/lib/server/email/templateHandlers';

// Employees can only send a test to their own address, so the company
// mailbox can never be used to email arbitrary people.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, EMAIL_TEMPLATE_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const result = await sendTemplateTest(await req.json().catch(() => null), access.employee.email);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
