import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword, verifyPassword } from '@/lib/auth/password';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logAuthEvent } from '@/lib/server/auditLog';

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(200, 'New password must be at most 200 characters.'),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const employee = await prisma.employee.findUnique({ where: { id: session.sub } });
  if (!employee) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const valid = await verifyPassword(parsed.data.currentPassword, employee.passwordHash);
  if (!valid) {
    return NextResponse.json({ ok: false, error: 'Current password is incorrect.' }, { status: 400 });
  }

  const passwordHash = await hashPassword(parsed.data.newPassword);
  await prisma.employee.update({ where: { id: session.sub }, data: { passwordHash } });
  await logAuthEvent({ area: 'portal', actorId: employee.id, actorName: employee.name, action: 'auth.password_changed' });

  return NextResponse.json({ ok: true });
});
