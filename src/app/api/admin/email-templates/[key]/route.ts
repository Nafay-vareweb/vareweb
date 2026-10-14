import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminActor } from '@/lib/server/auditLog';
import { resetTemplate, saveTemplate, type TemplateActor } from '@/lib/server/email/templateHandlers';

type Ctx = { params: Promise<{ key: string }> };

async function actorFor(req: NextRequest): Promise<TemplateActor> {
  const actor = await getAdminActor(req);
  return { type: 'ADMIN', id: actor?.actorId ?? null, name: actor?.actorName ?? null };
}

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { key } = await params;
  const result = await saveTemplate(key, await req.json().catch(() => null), await actorFor(req));
  if (!result.ok) return noStoreJson({ ok: false, error: result.error, problems: result.problems }, { status: result.status });
  return noStoreJson({ ok: true, template: result.data });
});

// Reset to the built-in default (drops the override row; keeps "off").
export const DELETE = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { key } = await params;
  const result = await resetTemplate(key, await actorFor(req));
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, template: result.data });
});
