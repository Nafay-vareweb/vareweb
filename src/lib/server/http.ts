import type { NextRequest } from 'next/server';

/**
 * Best-effort client IP behind Vercel's proxy — needed for Meta Conversions
 * API's `client_ip_address` match parameter (Meta CAPI events without an IP
 * + user agent have significantly lower event match quality).
 */
export function getClientIp(req: NextRequest): string | undefined {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) return forwardedFor.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? undefined;
}

export function getClientUserAgent(req: NextRequest): string | undefined {
  return req.headers.get('user-agent') ?? undefined;
}
