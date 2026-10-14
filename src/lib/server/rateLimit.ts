import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getClientIp } from '@/lib/server/http';

// Fixed-window rate limiting backed by the RateLimit table, so a limit holds
// across every server instance (serverless functions don't share memory).
// If the database is unreachable the limiter falls back to a per-process
// counter instead of failing the request.

export interface RateLimitRule {
  /** Namespace, e.g. 'login:admin:ip'. */
  scope: string;
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const memory = new Map<string, { count: number; resetAt: number }>();

function hashKey(scope: string, identifier: string): string {
  return createHash('sha256').update(`${scope}\u0000${identifier.toLowerCase()}`).digest('hex');
}

function memoryHit(key: string, rule: RateLimitRule, now: number): { count: number; resetAt: number } {
  const current = memory.get(key);
  if (!current || current.resetAt <= now) {
    const fresh = { count: 1, resetAt: now + rule.windowMs };
    memory.set(key, fresh);
    if (memory.size > 10_000) {
      for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
    }
    return fresh;
  }
  current.count += 1;
  return current;
}

/** Counts one hit against `identifier` and says whether it is within the limit. */
export async function rateLimit(rule: RateLimitRule, identifier: string): Promise<RateLimitResult> {
  const key = hashKey(rule.scope, identifier);
  const now = Date.now();
  let count: number;
  let resetAt: number;
  try {
    const nowDate = new Date(now);
    const newReset = new Date(now + rule.windowMs);
    // Assignments run left to right and see the OLD resetAt, so an expired
    // window restarts at 1 and a live one increments.
    await prisma.$executeRaw`
      INSERT INTO RateLimit (\`key\`, \`count\`, resetAt) VALUES (${key}, 1, ${newReset})
      ON DUPLICATE KEY UPDATE
        \`count\` = IF(resetAt <= ${nowDate}, 1, \`count\` + 1),
        resetAt = IF(resetAt <= ${nowDate}, ${newReset}, resetAt)`;
    const row = await prisma.rateLimit.findUnique({ where: { key }, select: { count: true, resetAt: true } });
    count = row?.count ?? 1;
    resetAt = row?.resetAt.getTime() ?? now + rule.windowMs;
  } catch (err) {
    console.error('[rate-limit] database unavailable, using in-process counter', err);
    ({ count, resetAt } = memoryHit(key, rule, now));
  }
  return {
    allowed: count <= rule.limit,
    remaining: Math.max(0, rule.limit - count),
    retryAfterSeconds: Math.max(1, Math.ceil((resetAt - now) / 1000)),
  };
}

/** Gives one hit back (e.g. a sign-in attempt that turned out to be correct). */
export async function refundRateLimit(rule: RateLimitRule, identifier: string): Promise<void> {
  const key = hashKey(rule.scope, identifier);
  const mem = memory.get(key);
  if (mem && mem.count > 0) mem.count -= 1;
  await prisma.$executeRaw`UPDATE RateLimit SET \`count\` = GREATEST(\`count\` - 1, 0) WHERE \`key\` = ${key}`.catch(() => {});
}

/** Clears a counter, e.g. the per-account login counter after a successful sign-in. */
export async function resetRateLimit(rule: RateLimitRule, identifier: string): Promise<void> {
  const key = hashKey(rule.scope, identifier);
  memory.delete(key);
  await prisma.rateLimit.deleteMany({ where: { key } }).catch(() => {});
}

/** Deletes expired counters (maintenance job). */
export async function purgeExpiredRateLimits(): Promise<number> {
  const { count } = await prisma.rateLimit.deleteMany({ where: { resetAt: { lt: new Date() } } });
  return count;
}

/**
 * The client IP to rate-limit on, or null when the request carries none —
 * per-IP limits are skipped then, rather than lumping every such visitor
 * into one shared bucket that a single abuser could exhaust for everyone.
 */
export function clientKey(req: NextRequest): string | null {
  const ip = getClientIp(req)?.trim();
  return ip ? ip : null;
}

export function tooManyRequests(result: RateLimitResult, message = 'Too many attempts. Please wait a few minutes and try again.'): Response {
  return new Response(JSON.stringify({ ok: false, error: message }), {
    status: 429,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'Retry-After': String(result.retryAfterSeconds),
    },
  });
}

// ── Shared rules ────────────────────────────────────────────────────

const MINUTE = 60_000;

/** Failed sign-ins from one IP address, across all accounts (successful ones are refunded). */
export const LOGIN_IP_RULE = (area: string): RateLimitRule => ({ scope: `login:${area}:ip`, limit: 20, windowMs: 15 * MINUTE });
/** Failed sign-ins for one account from one IP address — the hard brake on one source guessing. */
export const LOGIN_ACCOUNT_IP_RULE = (area: string): RateLimitRule => ({ scope: `login:${area}:account-ip`, limit: 8, windowMs: 15 * MINUTE });
/** Failed sign-ins for one account from anywhere — caps distributed guessing (known devices are exempt). */
export const LOGIN_ACCOUNT_RULE = (area: string): RateLimitRule => ({ scope: `login:${area}:account`, limit: 20, windowMs: 15 * MINUTE });
/** Public website form submissions from one IP address. */
export const FORM_IP_RULE: RateLimitRule = { scope: 'form:ip', limit: 12, windowMs: 10 * MINUTE };

/** Current count for `identifier` without adding a hit. */
export async function peekRateLimit(rule: RateLimitRule, identifier: string): Promise<RateLimitResult> {
  const key = hashKey(rule.scope, identifier);
  const now = Date.now();
  let count = 0;
  let resetAt = now + rule.windowMs;
  try {
    const row = await prisma.rateLimit.findUnique({ where: { key }, select: { count: true, resetAt: true } });
    if (row && row.resetAt.getTime() > now) {
      count = row.count;
      resetAt = row.resetAt.getTime();
    }
  } catch {
    const mem = memory.get(key);
    if (mem && mem.resetAt > now) {
      count = mem.count;
      resetAt = mem.resetAt;
    }
  }
  return {
    allowed: count < rule.limit,
    remaining: Math.max(0, rule.limit - count),
    retryAfterSeconds: Math.max(1, Math.ceil((resetAt - now) / 1000)),
  };
}
