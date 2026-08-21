import { type NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/auth/session';
import { verifyEmployeeSession, EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { verifyClientSession, CLIENT_SESSION_COOKIE } from '@/lib/auth/client-session';

// Runs on the Edge runtime, so this (and everything it imports) must stay
// Node-free — no Prisma, no bcrypt. Session verification is pure `jose`.

const PUBLIC_ADMIN_PATHS = ['/admin/login'];
const PUBLIC_ADMIN_API_PATHS = ['/api/admin/auth/login'];
const PUBLIC_PORTAL_PATHS = ['/portal/login'];
const PUBLIC_PORTAL_API_PATHS = ['/api/portal/auth/login'];
// Deliberately '/client-portal', not '/client' — '/client-preview' (an
// unrelated public marketing page) would also match a bare '/client' prefix
// under this same startsWith() check below.
const PUBLIC_CLIENT_PORTAL_PATHS = ['/client-portal/login'];
const PUBLIC_CLIENT_PORTAL_API_PATHS = ['/api/client-portal/auth/login'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
  ],
};
