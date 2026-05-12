import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'

export async function middleware(request: NextRequest) {
  const { supabase, response, user } = await updateSession(request)

  const { pathname } = request.nextUrl
  
  // Routes that require authentication
  const protectedRoutes = ['/admin/dashboard', '/admin/blogs', '/admin/resumes', '/admin/clients', '/admin/contact', '/admin/careers', '/admin/users', '/admin/profile']
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))

  if (isProtectedRoute) {
    if (!user) {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Role-based access
    const role = user.user_metadata?.role || 'ADMIN'
    const rolePermissions: Record<string, string[]> = {
      ADMIN: ['*'],
      BLOG_MANAGER: ['/admin/dashboard', '/admin/blogs', '/admin/profile'],
      CV_CHECKER: ['/admin/dashboard', '/admin/resumes', '/admin/careers', '/admin/profile'],
      CLIENT_CHECKER: ['/admin/dashboard', '/admin/clients', '/admin/contact', '/admin/profile'],
    }

    const allowedRoutes = rolePermissions[role] || []
    const hasAccess = allowedRoutes.includes('*') || allowedRoutes.some(r => pathname.startsWith(r))

    if (!hasAccess) {
      return NextResponse.redirect(new URL('/admin/dashboard?accessDenied=true', request.url))
    }
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Public assets
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
