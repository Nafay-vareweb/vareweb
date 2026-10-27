import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminActor } from '@/lib/server/auditLog';
import { updateStep } from '@/lib/server/newsletter/handlers';

type Ctx = { params: Promise<{ day: string }> };

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { day } = await params;
  const actor = await getAdminActor(req);
  const result = await updateStep(Number(day), await req.json().catch(() => null), { type: 'ADMIN', id: actor?.actorId ?? 'unknown', name: actor?.actorName ?? 'Admin' });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
