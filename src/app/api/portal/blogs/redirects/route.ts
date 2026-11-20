import { NextRequest } from 'next/server';
import { z } from 'zod';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { BLOGS_ROLES } from '@/lib/roles';
import { listBlogRedirects, saveBlogRedirect } from '@/lib/server/blogRedirects';

const schema = z.object({ fromPath: z.string().max(2048), toUrl: z.string().max(2048) });

export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  return noStoreJson({ ok: true, redirects: await listBlogRedirects() });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid data.' }, { status: 400 });
  const result = await saveBlogRedirect(parsed.data, access.employee.name);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, redirect: result.data });
});
