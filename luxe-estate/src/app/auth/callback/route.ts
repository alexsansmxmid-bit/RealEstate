import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

/**
 * OAuth & Magic-link callback handler.
 * Supabase redirects here after a successful OAuth sign-in or
 * email-link click. We exchange the code for a session and then
 * redirect the user to the originally requested page (or home).
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // `next` is the page the user was trying to visit before sign-in
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Something went wrong — redirect to an error page or back to login
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`)
}
