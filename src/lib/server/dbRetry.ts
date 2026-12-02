// Read helpers for ISR-cached public pages (blog, authors, homepage, sitemap).
//
// They THROW on a database failure instead of returning null/[]. When a
// background regeneration throws, Next keeps serving the last good cached
// page, so visitors and crawlers never see an empty blog or a cached 404
// just because the database was briefly unreachable. Returning null/[]
// instead gets cached as if the posts really didn't exist.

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

export async function withDbRetry<T>(label: string, fn: () => Promise<T>): Promise<T> {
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
