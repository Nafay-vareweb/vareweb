import type { NextRequest } from 'next/server';
import { verifyAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/auth/session';

// src/proxy.ts already rejects unauthenticated /api/admin/* requests; this is
// for handlers that need to know WHICH admin is calling (per-admin state such
// as the notification watermark, account settings, "updated by" stamps).
export async function getAdminSession(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  return token ? verifyAdminSession(token) : null;
}
