import { NextResponse } from 'next/server'
import { dutySchedules } from '@/data/site'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin, supabaseMissingResponse } from '@/lib/api-response'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!canUseSupabaseAdmin()) return supabaseMissingResponse(dutySchedules)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('duty_schedules')
    .select('*')
    .order('schedule_date', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ ok: true, source: 'fallback-local', message: error.message, data: dutySchedules })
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
    .from('duty_schedules')
    .insert({
      title: body.title,
      schedule_date: body.schedule_date || body.date,
      prayer_name: body.prayer_name,
      imam: body.imam,
      muadzin: body.muadzin,
      khatib: body.khatib,
      bilal: body.bilal,
      location: body.location,
      notes: body.notes,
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
    .from('duty_schedules')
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
  const { error } = await supabase.from('duty_schedules').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
