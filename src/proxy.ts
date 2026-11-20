import { type NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/auth/session';
import { verifyEmployeeSession, EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { verifyClientSession, CLIENT_SESSION_COOKIE } from '@/lib/auth/client-session';
import { findRedirect } from '@/lib/server/redirectLookup';

// Next 16 runs the proxy on the Node.js runtime. Session verification is still
// pure `jose` (no database on the signed-in paths); the only database read
// here is the dashboard-managed redirect list for public pages, which is held
// in memory (see redirectLookup.ts) and fails open.

const PUBLIC_ADMIN_PATHS = ['/admin/login'];
const PUBLIC_ADMIN_API_PATHS = ['/api/admin/auth/login'];
const PUBLIC_PORTAL_PATHS = ['/portal/login'];
const PUBLIC_PORTAL_API_PATHS = ['/api/portal/auth/login'];
// Deliberately '/client-portal', not '/client' — '/client-preview' (an
// unrelated public marketing page) would also match a bare '/client' prefix
// under this same startsWith() check below.
const PUBLIC_CLIENT_PORTAL_PATHS = ['/client-portal/login'];
const PUBLIC_CLIENT_PORTAL_API_PATHS = ['/api/client-portal/auth/login'];

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * Cross-site request forgery guard for the signed-in APIs. SameSite=Lax
 * cookies already stop other sites, but not other subdomains of the same
 * site (e.g. hosted landing pages on link.vareweb.com), so a state-changing
 * request must come from this exact origin.
 */
function isCrossOriginWrite(request: NextRequest): boolean {
  if (!MUTATING_METHODS.has(request.method)) return false;
  const origin = request.headers.get('origin');
  if (origin) {
    let originHost: string;
    try {
      originHost = new URL(origin).host.toLowerCase();
    } catch {
      return true; // "null" or garbage
    }
    const hosts = [request.headers.get('x-forwarded-host'), request.headers.get('host'), request.nextUrl.host]
      .filter((h): h is string => Boolean(h))
      .map((h) => h.split(',')[0].trim().toLowerCase());
    return !hosts.includes(originHost);
  }
  // No Origin header: fall back to Fetch Metadata when the browser sends it.
  const site = request.headers.get('sec-fetch-site');
  return site !== null && site !== 'same-origin' && site !== 'none';
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/api/') && isCrossOriginWrite(request)) {
    return NextResponse.json({ ok: false, error: 'Cross-site request blocked.' }, { status: 403 });
  }

  const isAdminUI = pathname.startsWith('/admin');
  const isAdminAPI = pathname.startsWith('/api/admin');
  const isPortalUI = pathname.startsWith('/portal');
  const isPortalAPI = pathname.startsWith('/api/portal');

  if (isAdminUI || isAdminAPI) {
    const isPublicPath =
      PUBLIC_ADMIN_PATHS.includes(pathname) || PUBLIC_ADMIN_API_PATHS.includes(pathname);

    const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const session = token ? await verifyAdminSession(token) : null;

    if (isPublicPath) {
      // Already signed in and hitting the login page — go straight to the dashboard.
      if (pathname === '/admin/login' && session) {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      return NextResponse.next();
    }

    if (!session) {
      if (isAdminAPI) {
        return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      }
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  if (isPortalUI || isPortalAPI) {
    const isPublicPath =
      PUBLIC_PORTAL_PATHS.includes(pathname) || PUBLIC_PORTAL_API_PATHS.includes(pathname);

    const token = request.cookies.get(EMPLOYEE_SESSION_COOKIE)?.value;
    const session = token ? await verifyEmployeeSession(token) : null;

    if (isPublicPath) {
      // Already signed in and hitting the login page — go straight to the dashboard.
      if (pathname === '/portal/login' && session) {
        return NextResponse.redirect(new URL('/portal', request.url));
      }
      return NextResponse.next();
    }

    if (!session) {
      if (isPortalAPI) {
        return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      }
      const loginUrl = new URL('/portal/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  const isClientPortalUI = pathname.startsWith('/client-portal');
  const isClientPortalAPI = pathname.startsWith('/api/client-portal');

  if (isClientPortalUI || isClientPortalAPI) {
    const isPublicPath =
      PUBLIC_CLIENT_PORTAL_PATHS.includes(pathname) || PUBLIC_CLIENT_PORTAL_API_PATHS.includes(pathname);

    const token = request.cookies.get(CLIENT_SESSION_COOKIE)?.value;
    const session = token ? await verifyClientSession(token) : null;

    if (isPublicPath) {
      // Already signed in and hitting the login page — go straight to the dashboard.
      if (pathname === '/client-portal/login' && session) {
        return NextResponse.redirect(new URL('/client-portal', request.url));
      }
      return NextResponse.next();
    }

    if (!session) {
      if (isClientPortalAPI) {
        return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      }
      const loginUrl = new URL('/client-portal/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // Public pages: forward any URL that has a dashboard redirect (Blog Posts →
  // Redirects). Only for page loads — a redirect must not swallow form posts.
  if (request.method === 'GET' || request.method === 'HEAD') {
    const destination = await findRedirect(pathname);
    if (destination) {
      const target = new URL(destination, request.url);
      // Keep tracking parameters (?utm_…) unless the destination sets its own.
      if (!target.search) target.search = request.nextUrl.search;
      return NextResponse.redirect(target, 308);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    '/portal/:path*',
    '/api/portal/:path*',
    '/client-portal/:path*',
    '/api/client-portal/:path*',
    // Every other page, for dashboard-managed redirects. Skips the signed-in
    // areas above, the public API, Next's internals and static asset files.
    '/((?!(?:api|admin|portal|client-portal|_next)(?:/|$)|.*\\.(?:png|jpe?g|gif|svg|webp|avif|ico|css|js|map|woff2?|ttf|otf|eot|mp4|webm|txt|xml|json|pdf)$).*)',
  ],
};
