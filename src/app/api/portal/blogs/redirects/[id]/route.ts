import { NextRequest } from 'next/server';
import { z } from 'zod';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { BLOGS_ROLES } from '@/lib/roles';
import { deleteBlogRedirect, updateBlogRedirect } from '@/lib/server/blogRedirects';

type Ctx = { params: Promise<{ id: string }> };

const schema = z.object({ toUrl: z.string().max(2048) });

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const { id } = await params;
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid data.' }, { status: 400 });
  const result = await updateBlogRedirect(id, parsed.data);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, redirect: result.data });
});

export const DELETE = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const { id } = await params;
  const result = await deleteBlogRedirect(id);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true });
});
