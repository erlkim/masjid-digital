import { NextResponse } from 'next/server'
import { articles } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin, supabaseMissingResponse } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) return supabaseMissingResponse(articles)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ ok: true, source: 'fallback-local', message: error.message, data: articles })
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
    .from('articles')
    .insert({
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      content: body.content,
      cover_url: body.cover_url || body.coverUrl,
      published_date: body.published_date || body.date,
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

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('articles')
    .update({ ...body, updated_at: new Date().toISOString() })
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
  const { error } = await supabase.from('articles').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
