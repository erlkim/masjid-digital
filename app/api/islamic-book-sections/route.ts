import { NextResponse } from 'next/server'
import { getAllFallbackKitabSections } from '@/data/kitab-contents'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin, supabaseMissingResponse } from '@/lib/api-response'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const bookSlug = searchParams.get('book_slug') || searchParams.get('slug') || ''
  const fallback = bookSlug
    ? getAllFallbackKitabSections().filter((item) => item.book_slug === bookSlug)
    : getAllFallbackKitabSections()

  if (!canUseSupabaseAdmin()) return supabaseMissingResponse(fallback)

  const supabase = createSupabaseAdmin()
  let query = supabase
    .from('islamic_book_sections')
    .select('*')
    .order('book_slug', { ascending: true })
    .order('position', { ascending: true })
    .order('created_at', { ascending: true })

  if (bookSlug) {
    query = query.eq('book_slug', bookSlug)
  }

  const { data, error } = await query

  if (error) return NextResponse.json({ ok: true, source: 'fallback-local', message: error.message, data: fallback })
  return NextResponse.json({ ok: true, source: 'supabase', data: data?.length ? data : fallback })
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
    .from('islamic_book_sections')
    .insert({
      book_slug: body.book_slug,
      title: body.title,
      slug: body.slug || '',
      section_type: body.section_type || 'Bab',
      arabic: body.arabic || '',
      latin: body.latin || '',
      translation: body.translation || '',
      body: body.body || '',
      notes: body.notes || '',
      position: Number(body.position || 0),
      status: body.status || 'published',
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

  const payload = {
    ...body,
    position: Number(body.position || 0),
    updated_at: new Date().toISOString(),
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('islamic_book_sections')
    .update(payload)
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
  const { error } = await supabase.from('islamic_book_sections').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
