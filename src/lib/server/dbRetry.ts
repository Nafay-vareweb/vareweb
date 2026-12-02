// Read helpers for ISR-cached public pages (blog, authors, homepage, sitemap).
//
// They THROW on a database failure instead of returning null/[]. When a
// background regeneration throws, Next keeps serving the last good cached
// page, so visitors and crawlers never see an empty blog or a cached 404
// just because the database was briefly unreachable. Returning null/[]
// instead gets cached as if the posts really didn't exist.

import { unstable_cache } from 'next/cache';

const RETRY_DELAYS_MS = [300, 1000];

/**
 * The hosting account allows a fixed number of new database connections per
 * hour (MySQL error 1226). Once that is used up, every attempt is refused
 * until the hour rolls over, so retrying only wastes time.
 */
function isConnectionQuotaError(error: unknown): boolean {
  const seen = new Set<unknown>();
  let e: unknown = error;
  while (e && typeof e === 'object' && !seen.has(e)) {
    seen.add(e);
    const text = `${(e as { message?: unknown }).message ?? ''} ${(e as { code?: unknown }).code ?? ''}`;
    if (/ER_USER_LIMIT_REACHED|max_connections_per_hour|\b1226\b/.test(text)) return true;
    e = (e as { cause?: unknown }).cause;
  }
  return /ER_USER_LIMIT_REACHED|max_connections_per_hour/.test(String(error));
}

/**
 * True while `next build` runs without DATABASE_URL (it has been missing from
 * the Vercel build environment even though the running site has it). Only
 * then may a page be built without data; a database that is configured but
 * down still fails the build, so the previous good deployment stays live.
 */
function buildingWithoutDatabase(): boolean {
  return process.env.NEXT_PHASE === 'phase-production-build' && !process.env.DATABASE_URL;
}

// Lowers the refresh interval of the page being built to 60s: Next gives a
// page the shortest revalidate of any cache it reads while rendering. So a
// page built without data replaces itself with real data on its first
// refresh at runtime, and that render (which doesn't come here) goes back to
// the page's normal daily interval.
const refreshSoon = unstable_cache(async () => true, ['built-without-database'], { revalidate: 60 });

interface BuildFallback<T> {
  /** What to build with when the build has no DATABASE_URL. */
  value: T;
  /** Make the page refresh within a minute (pages); leave false for generateStaticParams. */
  refreshSoon: boolean;
}

export async function withDbRetry<T>(label: string, fn: () => Promise<T>, buildFallback?: BuildFallback<T>): Promise<T> {
  if (buildFallback && buildingWithoutDatabase()) {
    console.warn(`[db] ${label}: DATABASE_URL is not set during this build — building without data; it fills in at runtime.`);
    if (buildFallback.refreshSoon) await refreshSoon();
    return buildFallback.value;
  }
  let lastError: unknown;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      console.error(`[db] ${label} failed (attempt ${attempt + 1}):`, error);
      if (isConnectionQuotaError(error) || attempt === RETRY_DELAYS_MS.length) break;
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
    }
  }
  throw lastError;
}
