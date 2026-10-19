import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE } from '@/lib/auth/session';
import { getAdminActor, logAuthEvent } from '@/lib/server/auditLog';

export async function POST(req: NextRequest) {
  // Signing out always succeeds — the trail entry is best-effort.
  const actor = await getAdminActor(req).catch(() => null);
  if (actor) await logAuthEvent({ area: 'admin', ...actor, action: 'auth.signed_out' });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
