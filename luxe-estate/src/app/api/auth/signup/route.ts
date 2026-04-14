import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

// ── POST /api/auth/signup ──────────────────────────────────────────────────────
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, fullName = '' } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email y contraseña son requeridos.' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'La contraseña debe tener al menos 6 caracteres.' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/auth/callback`,
      },
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      message: 'Revisa tu correo para confirmar tu cuenta.',
      user: data.user ? { id: data.user.id, email: data.user.email } : null,
    })
  } catch (e) {
    return NextResponse.json({ error: 'Error interno del servidor.' }, { status: 500 })
  }
}
