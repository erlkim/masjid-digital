import { NextResponse } from 'next/server'
import { events } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin, supabaseMissingResponse } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) return supabaseMissingResponse(events)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ ok: true, source: 'fallback-local', message: error.message, data: events })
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
    .from('events')
    .insert({
      title: body.title,
      slug: body.slug,
      description: body.description,
      speaker: body.speaker,
      event_date: body.event_date || body.date,
      event_time: body.event_time || body.time,
      location: body.location,
      category: body.category,
      poster_url: body.poster_url || body.posterUrl,
      status: body.status || 'active',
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
    .from('events')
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
  const { error } = await supabase.from('events').delete().eq('id', id)
  if (error) return errorResponse(error.message)

  return NextResponse.json({ ok: true, source: 'supabase', id })
}
