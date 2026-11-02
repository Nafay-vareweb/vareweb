import { NextRequest } from 'next/server';
import { z } from 'zod';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { deleteBlogRedirect, updateBlogRedirect } from '@/lib/server/blogRedirects';

type Ctx = { params: Promise<{ id: string }> };

// No inline auth check — src/proxy.ts already gates every /api/admin/* route.
const schema = z.object({ toUrl: z.string().max(2048) });

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid data.' }, { status: 400 });
  const result = await updateBlogRedirect(id, parsed.data);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, redirect: result.data });
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const result = await deleteBlogRedirect(id);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true });
});
