import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { verifyPassword } from '@/lib/auth/password';
import { signEmployeeSession, EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

const schema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email and password.' }, { status: 400 });
  }

  const { email, password } = parsed.data;

  const employee = await prisma.employee.findUnique({ where: { email } });
  const valid = employee ? await verifyPassword(password, employee.passwordHash) : false;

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
  return res;
});
