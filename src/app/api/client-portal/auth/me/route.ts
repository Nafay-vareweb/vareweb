import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClientSession, CLIENT_SESSION_COOKIE } from '@/lib/auth/client-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

// A deactivated or deleted client's cookie is still a valid JWT, so
// src/proxy.ts would bounce the login page straight back to the dashboard.
// Clearing it here lets the layout's redirect to the login page land.
function signedOut(status: 401 | 403, error: string) {
  const res = NextResponse.json({ ok: false, error }, { status });
  res.cookies.set(CLIENT_SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}

export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireClientSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const client = await prisma.client.findUnique({
    where: { id: session.sub },
    omit: { passwordHash: true },
  });
  if (!client) return signedOut(401, 'Unauthorized');
  if (client.status === 'INACTIVE') return signedOut(403, 'Your account is no longer active. Contact your account manager.');

  return NextResponse.json({ ok: true, client });
});
