import { NextResponse } from 'next/server'
import { islamicBooks } from '@/data/site'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin, supabaseMissingResponse } from '@/lib/api-response'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) return supabaseMissingResponse(islamicBooks)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('islamic_books')
    .select('*')
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ ok: true, source: 'fallback-local', message: error.message, data: islamicBooks })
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
    .from('islamic_books')
    .insert({
      title: body.title,
      slug: body.slug,
      author: body.author || '',
      category: body.category || 'Kitab',
      description: body.description || '',
      summary_id: body.summary_id || '',
      source_label: body.source_label || '',
      license_note: body.license_note || '',
      teacher_note: body.teacher_note || '',
      language: body.language || '',
      level: body.level || '',
      cover_url: body.cover_url || '',
      file_url: body.file_url || '',
      external_url: body.external_url || '',
      status: body.status || 'published',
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

  const payload = {
    ...body,
    position: Number(body.position || 0),
    updated_at: new Date().toISOString(),
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('islamic_books')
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
  const { error } = await supabase.from('islamic_books').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
