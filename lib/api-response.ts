import { NextResponse } from 'next/server'
import { canUseSupabaseAdmin } from '@/lib/supabase'

export function supabaseMissingResponse<T>(fallbackData: T, message = 'Data utama belum tersedia. Menampilkan data sementara.') {
  return NextResponse.json({
    ok: true,
    source: 'fallback-local',
    message,
    data: fallbackData,
  })
}

export function requireSupabaseAdmin() {
  if (canUseSupabaseAdmin()) return null

  return NextResponse.json(
    {
      ok: false,
      source: 'supabase',
      message: 'Koneksi database admin belum siap.',
    },
    { status: 503 }
  )
}

export function errorResponse(message: string, status = 500) {
  return NextResponse.json({ ok: false, message }, { status })
}
