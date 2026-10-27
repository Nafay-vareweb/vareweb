import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { NEWSLETTER_ROLES } from '@/lib/roles';
import { updateStep } from '@/lib/server/newsletter/handlers';

type Ctx = { params: Promise<{ day: string }> };

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const access = await requireEmployeeWithRole(req, NEWSLETTER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const { day } = await params;
  const result = await updateStep(Number(day), await req.json().catch(() => null), { type: 'EMPLOYEE', id: access.employee.id, name: access.employee.name });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
