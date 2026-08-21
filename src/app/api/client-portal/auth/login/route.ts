import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { verifyPassword } from '@/lib/auth/password';
import { signClientSession, CLIENT_SESSION_COOKIE } from '@/lib/auth/client-session';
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

  const client = await prisma.client.findUnique({ where: { email } });
  const valid = client ? await verifyPassword(password, client.passwordHash) : false;

  if (!client || !valid) {
    return NextResponse.json({ ok: false, error: 'Invalid email or password.' }, { status: 401 });
  }

  if (client.status === 'INACTIVE') {
    return NextResponse.json(
      { ok: false, error: 'Your account is no longer active. Contact your account manager.' },
      { status: 403 }
    );
  }

  const token = await signClientSession({ sub: client.id, email: client.email });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(CLIENT_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    // No maxAge/expires on purpose: a session cookie the browser drops when
    // fully closed. The JWT itself still carries a 12h hard expiry
    // (client-session.ts) as a backstop for browsers that restore sessions.
  });
  return res;
});
