import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClientSession } from '@/lib/auth/client-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireClientSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const client = await prisma.client.findUnique({
    where: { id: session.sub },
    omit: { passwordHash: true },
  });
  if (!client) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ ok: true, client });
});
