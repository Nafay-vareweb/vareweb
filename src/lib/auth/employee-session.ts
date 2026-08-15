import { SignJWT, jwtVerify } from 'jose';
import type { NextRequest } from 'next/server';

// Mirrors src/lib/auth/session.ts exactly, for a fully separate employee
// login (not the AdminUser). Pure JWT sign/verify only — no bcrypt/Prisma
// imports here, because this module also runs inside src/proxy.ts on the
// Edge runtime, which cannot use Node-only APIs.

export const EMPLOYEE_SESSION_COOKIE = 'vareweb_employee_session';
// Server-side hard cap on top of the cookie being a session cookie (see
// portal/auth/login/route.ts) — belt-and-suspenders in case a browser
// restores a previous session on relaunch instead of dropping it on close.
const SESSION_DURATION = '12h';

function getSecretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is not set');
  return new TextEncoder().encode(secret);
}

export interface EmployeeSessionPayload {
  sub: string; // Employee id
  email: string;
}

export async function signEmployeeSession(payload: EmployeeSessionPayload): Promise<string> {
  return new SignJWT({ email: payload.email, role: 'employee' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(SESSION_DURATION)
    .sign(getSecretKey());
}

export async function verifyEmployeeSession(token: string): Promise<EmployeeSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    // Same JWT_SECRET is used for both admin and employee sessions, so this
    // role check is what stops an admin token from ever being accepted here.
    if (payload.role !== 'employee' || !payload.sub || typeof payload.email !== 'string') return null;
    return { sub: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}

// Small convenience used by the ~8 portal API routes that need session.sub
// to scope a query to "the calling employee," not just gate access (the
// admin side doesn't need this — proxy.ts's gate is sufficient there since
// admin routes act on arbitrary records, not "my own" records).
export async function requireEmployeeSession(req: NextRequest): Promise<EmployeeSessionPayload | null> {
  const token = req.cookies.get(EMPLOYEE_SESSION_COOKIE)?.value;
  return token ? verifyEmployeeSession(token) : null;
}
