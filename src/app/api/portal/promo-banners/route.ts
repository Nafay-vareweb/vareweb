import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { PROMO_BANNER_ROLES } from '@/lib/roles';
import { createBanner, listBanners } from '@/lib/server/promo/handlers';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  return noStoreJson({ ok: true, ...(await listBanners()) });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const result = await createBanner(await req.json().catch(() => null), {
    type: 'EMPLOYEE',
    id: access.employee.id,
    name: access.employee.name,
  });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data }, { status: result.status ?? 200 });
});
