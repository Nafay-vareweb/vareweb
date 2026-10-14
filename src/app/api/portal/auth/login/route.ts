import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { beginLoginAttempt, loginSucceeded, verifyPasswordConstantTime } from '@/lib/server/loginGuard';
import { readJsonBody } from '@/lib/server/http';
import { signEmployeeSession, EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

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
    return NextResponse.json({ ok: false, error: 'Invalid email or password.' }, { status: 401 });
  }

  if (employee.status === 'TERMINATED') {
    return NextResponse.json(
      { ok: false, error: 'Your account is no longer active. Contact HR.' },
      { status: 403 }
    );
  }

  const token = await signEmployeeSession({ sub: employee.id, email: employee.email });

  const res = NextResponse.json({ ok: true });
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
  return res;
});
