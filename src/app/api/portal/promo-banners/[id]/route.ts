import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { PROMO_BANNER_ROLES } from '@/lib/roles';
import { deleteBanner, updateBanner } from '@/lib/server/promo/handlers';

type Ctx = { params: Promise<{ id: string }> };

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const { id } = await params;
  const result = await updateBanner(id, await req.json().catch(() => null));
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});

export const DELETE = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const { id } = await params;
  const result = await deleteBanner(id);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
