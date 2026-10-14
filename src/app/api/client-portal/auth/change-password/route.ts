import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword, verifyPassword } from '@/lib/auth/password';
import { requireClientSession } from '@/lib/auth/client-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(200, 'New password must be at most 200 characters.'),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireClientSession(req);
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

  const client = await prisma.client.findUnique({ where: { id: session.sub } });
  if (!client) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const valid = await verifyPassword(parsed.data.currentPassword, client.passwordHash);
  if (!valid) {
    return NextResponse.json({ ok: false, error: 'Current password is incorrect.' }, { status: 400 });
  }

  const passwordHash = await hashPassword(parsed.data.newPassword);
  await prisma.client.update({ where: { id: session.sub }, data: { passwordHash } });

  return NextResponse.json({ ok: true });
});
