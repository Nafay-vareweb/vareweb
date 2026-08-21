import { SignJWT, jwtVerify } from 'jose';
import type { NextRequest } from 'next/server';

// Mirrors src/lib/auth/employee-session.ts exactly, for a fully separate
// client login (not Employee or AdminUser). Pure JWT sign/verify only — no
// bcrypt/Prisma imports here, because this module also runs inside
// src/proxy.ts on the Edge runtime, which cannot use Node-only APIs.

export const CLIENT_SESSION_COOKIE = 'vareweb_client_session';
// Server-side hard cap on top of the cookie being a session cookie (see
// client-portal/auth/login/route.ts) — belt-and-suspenders in case a browser
// restores a previous session on relaunch instead of dropping it on close.
const SESSION_DURATION = '12h';

function getSecretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is not set');
  return new TextEncoder().encode(secret);
}

export interface ClientSessionPayload {
  sub: string; // Client id
  email: string;
}

export async function signClientSession(payload: ClientSessionPayload): Promise<string> {
  return new SignJWT({ email: payload.email, role: 'client' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(SESSION_DURATION)
    .sign(getSecretKey());
}

export async function verifyClientSession(token: string): Promise<ClientSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    // Admin, employee, and client sessions all share JWT_SECRET, so this role
    // check is what stops an admin/employee token from ever being accepted here.
    if (payload.role !== 'client' || !payload.sub || typeof payload.email !== 'string') return null;
    return { sub: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}

// Small convenience used by the client-portal API routes that need
// session.sub to scope a query to "my own" records.
export async function requireClientSession(req: NextRequest): Promise<ClientSessionPayload | null> {
  const token = req.cookies.get(CLIENT_SESSION_COOKIE)?.value;
  return token ? verifyClientSession(token) : null;
}
