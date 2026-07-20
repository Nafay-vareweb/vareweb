import { type NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/auth/session';

// Runs on the Edge runtime, so this (and everything it imports) must stay
// Node-free — no Prisma, no bcrypt. Session verification is pure `jose`.

const PUBLIC_ADMIN_PATHS = ['/admin/login'];
const PUBLIC_ADMIN_API_PATHS = ['/api/admin/auth/login'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminUI = pathname.startsWith('/admin');
  const isAdminAPI = pathname.startsWith('/api/admin');
  if (!isAdminUI && !isAdminAPI) {
    return NextResponse.next();
  }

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

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
