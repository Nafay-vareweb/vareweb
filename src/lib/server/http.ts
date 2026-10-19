import type { NextRequest } from 'next/server';

/**
 * Best-effort client IP behind Vercel's proxy — needed for Meta Conversions
 * API's `client_ip_address` match parameter (Meta CAPI events without an IP
 * + user agent have significantly lower event match quality).
 */
export function getClientIp(req: { headers: Pick<Headers, 'get'> }): string | undefined {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) return forwardedFor.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? undefined;
}

export function getClientUserAgent(req: NextRequest): string | undefined {
  return req.headers.get('user-agent') ?? undefined;
}

/**
 * JSON response that no browser, proxy or CDN may cache. Used for
 * per-user live state (notifications, dashboards) where a cached copy
 * would resurrect data the user just changed.
 */
export function noStoreJson(body: unknown, init?: ResponseInit): Response {
  const headers = new Headers(init?.headers);
  headers.set('Cache-Control', 'no-store, max-age=0');
  headers.set('Content-Type', 'application/json');
  return new Response(JSON.stringify(body), { ...init, headers });
}

export type JsonBodyResult = { ok: true; data: unknown } | { ok: false; status: 400 | 413; error: string };

/**
 * Reads a JSON request body, refusing anything over `maxBytes` without
 * buffering it all first — public endpoints must not let a stranger make
 * the server hold megabytes of junk in memory.
 */
export async function readJsonBody(req: Request, maxBytes = 64 * 1024): Promise<JsonBodyResult> {
  const tooLarge = { ok: false as const, status: 413 as const, error: 'The request is too large.' };
  const declared = Number(req.headers.get('content-length') ?? '');
  if (Number.isFinite(declared) && declared > maxBytes) return tooLarge;
  if (!req.body) return { ok: false, status: 400, error: 'Invalid request body.' };
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel().catch(() => {});
      return tooLarge;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    bytes.set(c, offset);
    offset += c.byteLength;
  }
  try {
    return { ok: true, data: JSON.parse(new TextDecoder().decode(bytes)) };
  } catch {
    return { ok: false, status: 400, error: 'Invalid request body.' };
  }
}
