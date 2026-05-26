import { NextResponse } from 'next/server'
import { gallery } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) {
    return NextResponse.json({ ok: true, source: 'fallback-local', data: gallery })
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('gallery_images')
    .select('*, gallery_albums(title, slug)')
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (error || !data?.length) {
    return NextResponse.json({ ok: true, source: 'fallback-local', message: error?.message, data: gallery })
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
    .from('gallery_images')
    .insert({
      album_id: body.album_id || body.albumId,
      title: body.title,
      image_url: body.image_url || body.imageUrl,
      alt_text: body.alt_text || body.altText,
      position: Number(body.position || 0),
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
    .from('gallery_images')
    .update({
      album_id: body.album_id || body.albumId || null,
      title: body.title,
      image_url: body.image_url || body.imageUrl,
      alt_text: body.alt_text || body.altText,
      position: Number(body.position || 0),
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
  const { error } = await supabase.from('gallery_images').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
