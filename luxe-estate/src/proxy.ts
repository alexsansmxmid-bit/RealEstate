import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'

/**
 * Next.js 16 proxy (replaces the classic middleware.ts convention).
 * Runs on every request to refresh the Supabase session cookie.
 */
export async function proxy(request: NextRequest) {
  // Refresh the session on every request
  const response = await updateSession(request)

  // ── Route protection ────────────────────────────────────────────────────────
  // Add any paths that require the user to be signed in
  const protectedPaths = ['/profile', '/favorites', '/admin']
  const { pathname } = request.nextUrl

  const isProtected = protectedPaths.some((path) => pathname.startsWith(path))

  if (isProtected) {
    // Supabase stores the session in cookies named after the project ref.
    // If neither cookie is present the user is not authenticated.
    const hasSession =
      request.cookies.has(`sb-knnzhundzkvjrlqatqrr-auth-token`) ||
      request.cookies.has('sb-access-token')

    if (!hasSession) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirectTo', pathname)
      return NextResponse.redirect(loginUrl)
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
     * - Public assets (svg, png, jpg, jpeg, gif, webp)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
