import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { PROMO_BANNER_ROLES } from '@/lib/roles';
import { getAutomationOverview, updateAutomation } from '@/lib/server/promo/handlers';

// The Promotions role manages public banners end to end (see
// PROMO_BANNER_ROLES), which includes the holiday automation.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  return noStoreJson({ ok: true, ...(await getAutomationOverview()) });
});

export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, PROMO_BANNER_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const result = await updateAutomation(await req.json().catch(() => null), access.employee.name);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
