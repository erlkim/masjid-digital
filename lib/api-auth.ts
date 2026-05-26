import { NextResponse } from 'next/server'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

function readBearerToken(request: Request) {
  const authHeader = request.headers.get('authorization') || ''
  return authHeader.startsWith('Bearer ') ? authHeader.slice(7) : ''
}

function allowedEmails() {
  return (process.env.ADMIN_ALLOWED_EMAILS || process.env.ADMIN_EMAIL || '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
}

export async function assertAdminToken(request: Request) {
  const expected = process.env.ADMIN_API_TOKEN
  const bearerToken = readBearerToken(request)
  const headerToken = request.headers.get('x-admin-token') || ''
  const token = bearerToken || headerToken

  if (expected && (bearerToken === expected || headerToken === expected)) {
    return null
  }

  if (token && canUseSupabaseAdmin()) {
    try {
      const supabase = createSupabaseAdmin()
      const { data, error } = await supabase.auth.getUser(token)
      const email = data.user?.email?.toLowerCase() || ''
      const emails = allowedEmails()

      if (!error && data.user && (!emails.length || emails.includes(email))) {
        return null
      }
    } catch {
      // lanjut ke response gagal di bawah
    }
  }

  if (!expected && !canUseSupabaseAdmin()) {
    return NextResponse.json(
      { ok: false, message: 'Admin auth belum dikonfigurasi.' },
      { status: 403 }
    )
  }

  return NextResponse.json(
    { ok: false, message: 'Akses admin tidak valid atau sudah kedaluwarsa.' },
    { status: 401 }
  )
}

export async function verifyAdminAccess(token: string) {
  if (!token) return { ok: false, message: 'Token/login admin wajib diisi.' }

  const expected = process.env.ADMIN_API_TOKEN
  if (expected && token === expected) {
    return { ok: true, mode: 'token', message: 'Token admin valid.' }
  }

  if (canUseSupabaseAdmin()) {
    const supabase = createSupabaseAdmin()
    const { data, error } = await supabase.auth.getUser(token)
    const email = data.user?.email?.toLowerCase() || ''
    const emails = allowedEmails()

    if (!error && data.user && (!emails.length || emails.includes(email))) {
      return { ok: true, mode: 'supabase-auth', email, message: 'Login Supabase Auth valid.' }
    }
  }

  return { ok: false, message: 'Akses admin tidak valid.' }
}
