import { NextResponse } from 'next/server'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  if (!canUseSupabaseAdmin()) return NextResponse.json({ ok: true, source: 'fallback-local', data: [] })

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('donation_confirmations')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', data })
}

export async function POST(request: Request) {
  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const body = await request.json().catch(() => null)
  if (!body) return errorResponse('Body tidak valid.', 400)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('donation_confirmations')
    .insert({
      donor_name: body.donor_name || body.name,
      donor_phone: body.donor_phone || body.phone,
      category: body.category,
      amount: Number(body.amount || 0),
      payment_method: body.payment_method || body.paymentMethod,
      proof_url: body.proof_url || body.proofUrl,
      message: body.message,
      status: 'pending',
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
    .from('donation_confirmations')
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
  const { error } = await supabase.from('donation_confirmations').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
