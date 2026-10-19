import { NextRequest, NextResponse, after } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { beginLoginAttempt, loginSucceeded, verifyPasswordConstantTime } from '@/lib/server/loginGuard';
import { readJsonBody } from '@/lib/server/http';
import { signEmployeeSession, EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logAuthEvent } from '@/lib/server/auditLog';

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(191),
  // bcrypt only reads the first 72 bytes; the cap just bounds the request.
  password: z.string().min(1).max(1024),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const read = await readJsonBody(req, 8 * 1024);
  if (!read.ok) return NextResponse.json({ ok: false, error: read.error }, { status: read.status });
  const body = read.data;

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email and password.' }, { status: 400 });
  }

  const { email, password } = parsed.data;

  const blocked = await beginLoginAttempt(req, 'portal', email);
  if (blocked) return blocked;

  const employee = await prisma.employee.findUnique({ where: { email } });
  const valid = await verifyPasswordConstantTime(password, employee?.passwordHash);

  if (!employee || !valid) {
    // Only attempts on a real account are worth reviewing; skipping unknown
    // emails also keeps a flood of made-up addresses out of the log. Written
    // after the response so the extra insert can't make known emails answer
    // slower than unknown ones (see verifyPasswordConstantTime).
    if (employee) after(() => logAuthEvent({ area: 'portal', actorId: employee.id, actorName: employee.name, action: 'auth.sign_in_failed', reason: 'wrong password' }));
    return NextResponse.json({ ok: false, error: 'Invalid email or password.' }, { status: 401 });
  }

  if (employee.status === 'TERMINATED') {
    after(() => logAuthEvent({ area: 'portal', actorId: employee.id, actorName: employee.name, action: 'auth.sign_in_failed', reason: 'account inactive' }));
    return NextResponse.json(
      { ok: false, error: 'Your account is no longer active. Contact HR.' },
      { status: 403 }
    );
  }

  const token = await signEmployeeSession({ sub: employee.id, email: employee.email });

  // The name personalizes the sign-in loading screen.
  const res = NextResponse.json({ ok: true, name: employee.name });
  res.cookies.set(EMPLOYEE_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    // No maxAge/expires on purpose: a session cookie that the browser drops
    // when it's fully closed. The JWT itself still carries a 12h hard expiry
    // (employee-session.ts) as a backstop for browsers that restore sessions
    // across restarts.
  });
  await loginSucceeded(req, res, 'portal', email);
  after(() => logAuthEvent({ area: 'portal', actorId: employee.id, actorName: employee.name, action: 'auth.signed_in' }));
  return res;
});
