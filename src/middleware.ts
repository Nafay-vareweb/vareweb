import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/middleware'

export async function middleware(request: NextRequest) {
  let supabaseResponse = await createClient(request)

  const supabase = (await import('@/utils/supabase/middleware')).createClient(request)
  // Note: Using the helper again to get the supabase client instance
  // In a real middleware, you'd refactor the helper to return both response and client
  
  // For now, let's just use the logic from proxy.ts but with Supabase
  const { pathname } = request.nextUrl
  
  // Routes that require authentication
  const protectedRoutes = ['/admin/dashboard', '/admin/blogs', '/admin/resumes', '/admin/clients', '/admin/contact', '/admin/careers', '/admin/users', '/admin/profile']
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))

  if (isProtectedRoute) {
    // We need to re-create the client to check the user
    // (A bit inefficient but safe for now given the current helpers)
    const { createServerClient } = await import('@supabase/ssr')
    const supabaseClient = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        cookies: {
          getAll() { return request.cookies.getAll() },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          },
        },
      }
    )

    const { data: { user }, error } = await supabaseClient.auth.getUser()

    if (error || !user) {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Role-based access (optional, if you have roles in user_metadata)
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

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images, etc.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
