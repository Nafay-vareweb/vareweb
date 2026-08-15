import { SignJWT, jwtVerify } from 'jose';

// Pure JWT sign/verify only — no bcrypt/Prisma imports here, because this
// module also runs inside src/middleware.ts on the Edge runtime, which
// cannot use Node-only APIs.

export const ADMIN_SESSION_COOKIE = 'vareweb_admin_session';
// Server-side hard cap on top of the cookie being a session cookie (see
// login/route.ts) — belt-and-suspenders in case a browser restores a
// previous session on relaunch instead of dropping it on close.
const SESSION_DURATION = '12h';

function getSecretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is not set');
  return new TextEncoder().encode(secret);
}

export interface AdminSessionPayload {
  sub: string; // AdminUser id
  email: string;
}

export async function signAdminSession(payload: AdminSessionPayload): Promise<string> {
  return new SignJWT({ email: payload.email, role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(SESSION_DURATION)
    .sign(getSecretKey());
}

export async function verifyAdminSession(token: string): Promise<AdminSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    // Both admin and employee sessions are signed with the same JWT_SECRET,
    // so this role check is what stops an employee token from ever being
    // accepted here (or vice versa in verifyEmployeeSession) even if a
    // cookie were somehow set on the wrong path.
    if (payload.role !== 'admin' || !payload.sub || typeof payload.email !== 'string') return null;
    return { sub: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}
