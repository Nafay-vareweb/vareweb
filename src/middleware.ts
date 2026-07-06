import { type NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

//   // Only run Supabase auth for admin routes
//   if (!pathname.startsWith('/admin')) {
//     return NextResponse.next()
//   }

//  // Lazy-load Supabase only for admin
//   const { updateSession } = await import('@/utils/supabase/middleware')
//   const { response, user } = await updateSession(request)

//   const protectedRoutes = ['/admin/dashboard', '/admin/blogs', '/admin/resumes', '/admin/clients', '/admin/contact', '/admin/careers', '/admin/users', '/admin/profile']
//   const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))

//   if (isProtectedRoute) {
//     if (!user) {
//       const loginUrl = new URL('/admin/login', request.url)
//       loginUrl.searchParams.set('redirect', pathname)
//       return NextResponse.redirect(loginUrl)
//     }

//     const role = user.user_metadata?.role || 'ADMIN'
//     const rolePermissions: Record<string, string[]> = {
//       ADMIN: ['*'],
//       BLOG_MANAGER: ['/admin/dashboard', '/admin/blogs', '/admin/profile'],
//       CV_CHECKER: ['/admin/dashboard', '/admin/resumes', '/admin/careers', '/admin/profile'],
//       CLIENT_CHECKER: ['/admin/dashboard', '/admin/clients', '/admin/contact', '/admin/profile'],
//     }

//     const allowedRoutes = rolePermissions[role] || []
//     const hasAccess = allowedRoutes.includes('*') || allowedRoutes.some(r => pathname.startsWith(r))

//     if (!hasAccess) {
//       return NextResponse.redirect(new URL('/admin/dashboard?accessDenied=true', request.url))
//     }
//   }

//   return response
// }

// export const config = {
//   matcher: [
//     '/admin/:path*',
//   ],
}
