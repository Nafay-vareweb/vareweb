import { prisma } from '@/lib/prisma';
import { normalizePath } from '@/lib/redirectPaths';

// Read by src/proxy.ts on every public page request, so the whole (small)
// redirect table is held in memory and refreshed every few seconds instead of
// hitting the database per request. Kept free of next/cache and anything else
// the proxy has no use for.

const REFRESH_MS = 15_000;
const RETRY_MS = 10_000;

interface Cache {
  map: Map<string, string>;
  expiresAt: number;
  loading: Promise<void> | null;
}

// On globalThis so the dashboard APIs (which clear it after a write) and the
// proxy see the same copy when they run in one server process.
const globalForCache = globalThis as unknown as { __redirectCache?: Cache };

function cache(): Cache {
  return (globalForCache.__redirectCache ??= { map: new Map(), expiresAt: 0, loading: null });
}

async function refresh(c: Cache): Promise<void> {
  try {
    const rows = await prisma.blogRedirect.findMany({ select: { fromPath: true, toUrl: true } });
    c.map = new Map(rows.map((r) => [normalizePath(r.fromPath), r.toUrl]));
    c.expiresAt = Date.now() + REFRESH_MS;
  } catch (error) {
    // Keep serving the last good copy; retry soon. Never let this break page loads.
    c.expiresAt = Date.now() + RETRY_MS;
    console.error('Failed to load redirects:', error);
  }
}

/** Makes the next lookup reload from the database (called after any redirect is changed). */
export function invalidateRedirectCache(): void {
  cache().expiresAt = 0;
}

/** Where a site path should be forwarded to, or null. Never throws. */
export async function findRedirect(pathname: string): Promise<string | null> {
  const c = cache();
  if (Date.now() >= c.expiresAt) {
    c.loading ??= refresh(c).finally(() => {
      c.loading = null;
    });
    await c.loading;
  }
  return c.map.get(normalizePath(pathname)) ?? null;
}
