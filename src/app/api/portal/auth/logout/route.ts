import { NextRequest, NextResponse } from 'next/server';
import { EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { getEmployeeActor, logAuthEvent } from '@/lib/server/auditLog';

export async function POST(req: NextRequest) {
  // Signing out always succeeds — the trail entry is best-effort.
  const actor = await getEmployeeActor(req).catch(() => null);
  if (actor) await logAuthEvent({ area: 'portal', ...actor, action: 'auth.signed_out' });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(EMPLOYEE_SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
