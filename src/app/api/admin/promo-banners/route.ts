import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminActor } from '@/lib/server/auditLog';
import { createBanner, listBanners } from '@/lib/server/promo/handlers';

// No inline auth check — src/proxy.ts already gates every /api/admin/* route
// on a valid Admin session before this handler ever runs.
export const GET = withErrorHandling(async () => {
  return noStoreJson({ ok: true, ...(await listBanners()) });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const actor = await getAdminActor(req);
  const result = await createBanner(await req.json().catch(() => null), {
    type: 'ADMIN',
    id: actor?.actorId ?? 'unknown',
    name: actor?.actorName ?? 'Admin',
  });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data }, { status: result.status ?? 200 });
});
