import { NextResponse } from 'next/server'
import { mosque } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin, getSupabaseStatus } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET() {
  const supabase = getSupabaseStatus()
  let database = {
    provider: 'supabase-postgres',
    configured: supabase,
    ok: false,
    message: canUseSupabaseAdmin() ? 'Belum dites.' : 'Supabase env belum lengkap.',
  }

  if (canUseSupabaseAdmin()) {
    const client = createSupabaseAdmin()
    const { error } = await client.from('mosque_profile').select('id').limit(1)

    database = {
      ...database,
      ok: !error,
      message: error?.message || 'Koneksi Supabase berhasil.',
    }
  }

  return NextResponse.json({
    ok: true,
    service: 'masjid-digital-vercel',
    mosque: mosque.name,
    database,
    time: new Date().toISOString(),
  })
}
