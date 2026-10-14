import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { deleteBanner, updateBanner } from '@/lib/server/promo/handlers';

type Ctx = { params: Promise<{ id: string }> };

// No inline auth check — src/proxy.ts already gates every /api/admin/* route.
export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const result = await updateBanner(id, await req.json().catch(() => null));
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const result = await deleteBanner(id);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
