import { createHmac, timingSafeEqual } from 'node:crypto';
import type { NextRequest, NextResponse } from 'next/server';
import { verifyPassword } from '@/lib/auth/password';
import {
  LOGIN_ACCOUNT_IP_RULE,
  LOGIN_ACCOUNT_RULE,
  LOGIN_IP_RULE,
  clientKey,
  rateLimit,
  refundRateLimit,
  resetRateLimit,
  tooManyRequests,
} from '@/lib/server/rateLimit';

// Brute-force protection shared by the admin, employee and client sign-in
// routes. Every attempt is counted BEFORE the password is checked (an
// atomic increment), so parallel requests can't slip past a limit:
//
//  - per IP, any account — refunded when the sign-in succeeds, so a whole
//    office signing in at shift start from one address never trips it;
//  - per account + IP — the hard brake on one source guessing one account;
//  - per account across all IPs — a ceiling on distributed guessing. Past
//    it, only browsers that have signed in to that account before (they
//    hold a signed "known device" cookie) get through, so an attacker who
//    floods an account can't lock its real owner out.

export type LoginArea = 'admin' | 'portal' | 'client';

// bcrypt hash of a random string nobody knows. Comparing against it when the
// email doesn't exist makes "unknown email" take as long as "wrong password",
// so response timing can't reveal which emails have accounts.
const DUMMY_HASH = '$2b$12$tXSK4BKgW6kx4TQaxz4CYuJFbjWxvl8CRdhRU/A/Gv6k5CcAKE9ae';

const DEVICE_COOKIE: Record<LoginArea, string> = { admin: 'vw_known_admin', portal: 'vw_known_portal', client: 'vw_known_client' };
// Scoped to the area's auth API, so the cookie is only ever sent to sign-in.
const DEVICE_COOKIE_PATH: Record<LoginArea, string> = { admin: '/api/admin/auth', portal: '/api/portal/auth', client: '/api/client-portal/auth' };
const DEVICE_COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

function deviceToken(area: LoginArea, email: string): string | null {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;
  return createHmac('sha256', secret).update(`known-device:${area}:${email.toLowerCase()}`).digest('base64url');
}

function isKnownDevice(req: NextRequest, area: LoginArea, email: string): boolean {
  const expected = deviceToken(area, email);
  const presented = req.cookies.get(DEVICE_COOKIE[area])?.value;
  if (!expected || !presented || presented.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(presented), Buffer.from(expected));
}

/** Counts this attempt; returns a 429 response when it must be refused, otherwise null. */
export async function beginLoginAttempt(req: NextRequest, area: LoginArea, email: string): Promise<Response | null> {
  const ip = clientKey(req);
  if (ip) {
    const perIp = await rateLimit(LOGIN_IP_RULE(area), ip);
    if (!perIp.allowed) return tooManyRequests(perIp);
    const perAccountIp = await rateLimit(LOGIN_ACCOUNT_IP_RULE(area), `${email}|${ip}`);
    if (!perAccountIp.allowed) {
      return tooManyRequests(perAccountIp, 'Too many failed sign-in attempts. Please wait 15 minutes and try again.');
    }
  }
  const perAccount = await rateLimit(LOGIN_ACCOUNT_RULE(area), email);
  if (!perAccount.allowed && !isKnownDevice(req, area, email)) {
    return tooManyRequests(
      perAccount,
      'Too many failed sign-in attempts for this account. Please try again later, or sign in from a device you have used before.'
    );
  }
  return null;
}

/** Always runs one bcrypt comparison, whether or not the account exists. */
export async function verifyPasswordConstantTime(password: string, hash: string | null | undefined): Promise<boolean> {
  if (!hash) {
    await verifyPassword(password, DUMMY_HASH).catch(() => false);
    return false;
  }
  return verifyPassword(password, hash).catch(() => false);
}

/**
 * A correct password: give back the attempts it used, clear this source's
 * failure count and remember the browser as a known device for the account.
 */
export async function loginSucceeded(req: NextRequest, res: NextResponse, area: LoginArea, email: string): Promise<void> {
  const ip = clientKey(req);
  await Promise.all([
    ip ? refundRateLimit(LOGIN_IP_RULE(area), ip) : null,
    ip ? resetRateLimit(LOGIN_ACCOUNT_IP_RULE(area), `${email}|${ip}`) : null,
    refundRateLimit(LOGIN_ACCOUNT_RULE(area), email),
  ]);
  const token = deviceToken(area, email);
  if (token) {
    res.cookies.set(DEVICE_COOKIE[area], token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: DEVICE_COOKIE_PATH[area],
      maxAge: DEVICE_COOKIE_MAX_AGE,
    });
  }
}
