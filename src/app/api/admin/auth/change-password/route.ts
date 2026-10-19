import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword, verifyPassword } from '@/lib/auth/password';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { getAdminSession } from '@/lib/server/adminSession';
import { logAuthEvent } from '@/lib/server/auditLog';

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(10, 'New password must be at least 10 characters.').max(200),
});

// Mirrors /api/portal/auth/change-password for the admin login.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' }, { status: 400 });
  }

  const admin = await prisma.adminUser.findUnique({ where: { id: session.sub } });
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const valid = await verifyPassword(parsed.data.currentPassword, admin.passwordHash);
  if (!valid) {
    return NextResponse.json({ ok: false, error: 'Current password is incorrect.' }, { status: 400 });
  }
  if (parsed.data.currentPassword === parsed.data.newPassword) {
    return NextResponse.json({ ok: false, error: 'Choose a password different from the current one.' }, { status: 400 });
  }

  const passwordHash = await hashPassword(parsed.data.newPassword);
  await prisma.adminUser.update({ where: { id: session.sub }, data: { passwordHash } });
  await logAuthEvent({ area: 'admin', actorId: admin.id, actorName: admin.name, action: 'auth.password_changed' });

  return NextResponse.json({ ok: true });
});
