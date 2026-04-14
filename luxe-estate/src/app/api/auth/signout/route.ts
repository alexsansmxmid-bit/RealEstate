import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

// ── POST /api/auth/signout ─────────────────────────────────────────────────────
export async function POST() {
  try {
    const supabase = await createClient()
    await supabase.auth.signOut()
    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ error: 'Error al cerrar sesión.' }, { status: 500 })
  }
}
