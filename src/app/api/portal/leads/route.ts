import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeLeadAccess } from '@/lib/server/employeeAccess';
import { leadListQuerySchema, listLeads } from '@/lib/server/leadsQuery';

// Only the lead types this employee's roles allow (marketing leads for
// Sales/Lead Generation, job applications for HR) — enforced here in the
// query, not just by hiding UI.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeLeadAccess(req);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });

  const parsed = leadListQuerySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) {
    return noStoreJson({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid filters.' }, { status: 400 });
  }
  if (parsed.data.type && !access.allowedTypes.includes(parsed.data.type)) {
    return noStoreJson({ ok: false, error: "You don't have access to these leads." }, { status: 403 });
  }

  const result = await listLeads(parsed.data, { allowedTypes: access.allowedTypes, meId: access.employee.id }, { forEmployee: true });
  return noStoreJson({ ok: true, ...result, allowedTypes: access.allowedTypes, me: { id: access.employee.id, name: access.employee.name } });
});
