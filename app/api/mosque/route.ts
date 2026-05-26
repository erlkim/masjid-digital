import { NextResponse } from 'next/server'
import { mosque } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin, supabaseMissingResponse } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) {
    return supabaseMissingResponse(mosque)
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_profile')
    .select('*')
    .order('created_at', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error || !data) {
    return NextResponse.json({
      ok: true,
      source: 'fallback-local',
      message: error?.message || 'Profil masjid belum ada di Supabase.',
      data: mosque,
    })
  }

  return NextResponse.json({ ok: true, source: 'supabase', data })
}

async function saveMosqueProfile(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const body = await request.json().catch(() => null)
  if (!body) return errorResponse('Body tidak valid.', 400)

  const supabase = createSupabaseAdmin()
  const payload = {
    name: body.name,
    tagline: body.tagline,
    description: body.description,
    address: body.address,
    city: body.city,
    phone: body.phone,
    whatsapp: body.whatsapp,
    email: body.email,
    map_url: body.map_url || body.mapUrl,
    logo_url: body.logo_url || body.logoUrl,
    hero_image_url: body.hero_image_url || body.heroImageUrl,
    updated_at: new Date().toISOString(),
  }

  const { data: existing } = await supabase.from('mosque_profile').select('id').limit(1).maybeSingle()
  const query = existing?.id
    ? supabase.from('mosque_profile').update(payload).eq('id', existing.id).select().single()
    : supabase.from('mosque_profile').insert(payload).select().single()

  const { data, error } = await query
  if (error) return errorResponse(error.message)

  return NextResponse.json({ ok: true, source: 'supabase', data })
}


export async function POST(request: Request) {
  return saveMosqueProfile(request)
}

export async function PATCH(request: Request) {
  return saveMosqueProfile(request)
}
