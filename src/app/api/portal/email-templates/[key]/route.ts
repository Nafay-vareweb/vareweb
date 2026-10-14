import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { EMAIL_TEMPLATE_ROLES } from '@/lib/roles';
import { resetTemplate, saveTemplate } from '@/lib/server/email/templateHandlers';

type Ctx = { params: Promise<{ key: string }> };

// Edit the wording and switch a template on/off.
export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const access = await requireEmployeeWithRole(req, EMAIL_TEMPLATE_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const { key } = await params;
  const result = await saveTemplate(key, await req.json().catch(() => null), {
    type: 'EMPLOYEE',
    id: access.employee.id,
    name: access.employee.name,
  });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error, problems: result.problems }, { status: result.status });
  return noStoreJson({ ok: true, template: result.data });
});

export const DELETE = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const access = await requireEmployeeWithRole(req, EMAIL_TEMPLATE_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const { key } = await params;
  const result = await resetTemplate(key, { type: 'EMPLOYEE', id: access.employee.id, name: access.employee.name });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, template: result.data });
});
