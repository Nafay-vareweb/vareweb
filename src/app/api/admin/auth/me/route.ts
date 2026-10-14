import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/auth/session';
import { withErrorHandling } from '@/lib/server/apiHandler';

async function sessionFrom(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  return token ? verifyAdminSession(token) : null;
}

export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await sessionFrom(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.adminUser.findUnique({
    where: { id: session.sub },
    select: { id: true, email: true, name: true },
  });
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ ok: true, user });
});

const patchSchema = z.object({ name: z.string().trim().min(1, 'Name is required.').max(80) });

// Account settings: display name. (Email is the login identity and is
// changed with `npm run seed:admin`, not from the browser.)
export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const session = await sessionFrom(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' }, { status: 400 });
  }
  const user = await prisma.adminUser.update({
    where: { id: session.sub },
    data: { name: parsed.data.name },
    select: { id: true, email: true, name: true },
  });
  return NextResponse.json({ ok: true, user });
});
