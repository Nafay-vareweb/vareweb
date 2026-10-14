import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminActor } from '@/lib/server/auditLog';
import { getAutomationOverview, updateAutomation } from '@/lib/server/promo/handlers';

export const GET = withErrorHandling(async () => {
  return noStoreJson({ ok: true, ...(await getAutomationOverview()) });
});

export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const actor = await getAdminActor(req);
  const result = await updateAutomation(await req.json().catch(() => null), actor?.actorName ?? 'Admin');
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
