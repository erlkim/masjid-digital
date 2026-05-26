import { NextResponse } from 'next/server'
import { mosquePrograms } from '@/data/site'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin, supabaseMissingResponse } from '@/lib/api-response'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) return supabaseMissingResponse(mosquePrograms)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_programs')
    .select('*')
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ ok: true, source: 'fallback-local', message: error.message, data: mosquePrograms })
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
    .from('mosque_programs')
    .insert({
      title: body.title,
      slug: body.slug,
      description: body.description,
      category: body.category || 'Program',
      image_url: body.image_url || body.imageUrl,
      target_amount: Number(body.target_amount || 0),
      collected_amount: Number(body.collected_amount || 0),
      status: body.status || 'active',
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
    target_amount: Number(body.target_amount || 0),
    collected_amount: Number(body.collected_amount || 0),
    position: Number(body.position || 0),
    updated_at: new Date().toISOString(),
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_programs')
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
  const { error } = await supabase.from('mosque_programs').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
