// Pure helpers for dashboard-managed redirects. No Prisma / Next imports, so the
// request proxy, the dashboard APIs and the tests can all share them.

/** Longest source path we store (the column is a unique-indexed VARCHAR(191)). */
export const MAX_SOURCE_LENGTH = 191;
const MAX_URL_LENGTH = 2048;

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Areas that must never be redirected away (would lock people out or break the site). */
const RESERVED_PREFIXES = ['/admin', '/portal', '/client-portal', '/api', '/_next'];

export function isReservedPath(path: string): boolean {
  return RESERVED_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

/**
 * The form a path is stored and matched in: lower-case, no trailing slash, and
 * the legacy "/blog" prefix folded into "/blogs" (next.config.ts already sends
 * /blog/* to /blogs/* before any redirect here is consulted).
 */
export function normalizePath(pathname: string): string {
  let path = pathname.toLowerCase().replace(/\/+$/, '');
  if (path === '/blog') path = '/blogs';
  else if (path.startsWith('/blog/')) path = `/blogs/${path.slice('/blog/'.length)}`;
  return path || '/';
}

/**
 * Turns whatever an editor typed into the site path to match, or null when it
 * isn't usable. Accepts "/services/old-page", "services/old-page" and full
 * URLs (the host, query and #fragment are dropped).
 */
export function parseSourcePath(input: string): string | null {
  const value = input.trim();
  if (!value || value.length > MAX_URL_LENGTH || /\s/.test(value)) return null;
  const isUrl = /^https?:\/\//i.test(value);
  if (!isUrl && !value.startsWith('/') && !value.includes('/')) return null; // a bare word is ambiguous — ask for a path
  if (!isUrl && value.startsWith('//')) return null;

  let pathname: string;
  try {
    pathname = new URL(isUrl || value.startsWith('/') ? value : `/${value}`, 'https://placeholder.invalid').pathname;
  } catch {
    return null;
  }
  const path = normalizePath(pathname);
  if (path === '/' || path.includes('//') || path.length > MAX_SOURCE_LENGTH) return null;
  if (isReservedPath(path)) return null;
  return path;
}

/**
 * Accepts a site path ("/blogs/x", "/services"), an absolute http(s) URL, or a
 * bare post slug (expanded to "/blogs/<slug>"). Rejects anything else —
 * notably "//host" and "javascript:" style values.
 */
export function parseTargetUrl(input: string): string | null {
  const value = input.trim();
  if (!value || value.length > MAX_URL_LENGTH || /\s/.test(value)) return null;
  if (value.startsWith('//')) return null;
  if (value.startsWith('/')) return value;
  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      return url.hostname ? url.toString() : null;
    } catch {
      return null;
    }
  }
  return SLUG_RE.test(value.toLowerCase()) ? `/blogs/${value.toLowerCase()}` : null;
}

/** The on-site path a destination points at, or null when it leaves the site. */
export function targetPath(toUrl: string): string | null {
  let pathname = toUrl;
  if (/^https?:\/\//i.test(toUrl)) {
    try {
      const url = new URL(toUrl);
      if (!/^(www\.)?vareweb\.com$/i.test(url.hostname)) return null;
      pathname = url.pathname;
    } catch {
      return null;
    }
  }
  if (!pathname.startsWith('/')) return null;
  return normalizePath(pathname.split(/[?#]/)[0]);
}

/** The blog post slug a site path points at ("/blogs/my-post" → "my-post"), if it is a post URL. */
export function blogSlugOfPath(path: string): string | null {
  const match = path.match(/^\/blogs\/([^/]+)$/);
  return match ? match[1] : null;
}

export function blogPath(slug: string): string {
  return `/blogs/${slug}`;
}
