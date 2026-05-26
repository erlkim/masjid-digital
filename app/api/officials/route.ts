import { NextResponse } from 'next/server'
import { officials } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) {
    return NextResponse.json({ ok: true, source: 'fallback-local', data: officials })
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_officials')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error || !data?.length) {
    return NextResponse.json({ ok: true, source: 'fallback-local', message: error?.message, data: officials })
  }

  return NextResponse.json({ ok: true, source: 'supabase', data })
}

export async function POST(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const body = await request.json().catch(() => null)
  if (!body) return errorResponse('Body tidak valid.', 400)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_officials')
    .insert({
      name: body.name,
      position: body.position,
      phone: body.phone,
      email: body.email,
      photo_url: body.photo_url || body.photoUrl,
      bio: body.bio,
      sort_order: Number(body.sort_order || body.sortOrder || 0),
      is_active: body.is_active === false || body.is_active === 'false' ? false : true,
    })
    .select()
    .single()

  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', data })
}

export async function PATCH(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const body = await request.json().catch(() => null)
  if (!body?.id) return errorResponse('Body harus memiliki id.', 400)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_officials')
    .update({
      name: body.name,
      position: body.position,
      phone: body.phone,
      email: body.email,
      photo_url: body.photo_url || body.photoUrl,
      bio: body.bio,
      sort_order: Number(body.sort_order || body.sortOrder || 0),
      is_active: body.is_active === false || body.is_active === 'false' ? false : true,
      updated_at: new Date().toISOString(),
    })
    .eq('id', body.id)
    .select()
    .single()

  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', data })
}

export async function DELETE(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) return errorResponse('Query id wajib diisi.', 400)

  const supabase = createSupabaseAdmin()
  const { error } = await supabase.from('mosque_officials').delete().eq('id', id)
  if (error) return errorResponse(error.message)

  return NextResponse.json({ ok: true, source: 'supabase', id })
}
