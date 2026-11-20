import { NextRequest } from 'next/server';
import { z } from 'zod';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminActor } from '@/lib/server/auditLog';
import { listBlogRedirects, saveBlogRedirect } from '@/lib/server/blogRedirects';

// No inline auth check — src/proxy.ts already gates every /api/admin/* route.
const schema = z.object({ fromPath: z.string().max(2048), toUrl: z.string().max(2048) });

export const GET = withErrorHandling(async () => {
  return noStoreJson({ ok: true, redirects: await listBlogRedirects() });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid data.' }, { status: 400 });
  const actor = await getAdminActor(req);
  const result = await saveBlogRedirect(parsed.data, actor?.actorName ?? 'Admin');
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, redirect: result.data });
});
