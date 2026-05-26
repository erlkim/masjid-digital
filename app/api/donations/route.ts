import { NextResponse } from 'next/server'
import { mosque } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

const fallbackDonation = {
  bankName: mosque.bankName,
  bankAccount: mosque.bankAccount,
  bankHolder: mosque.bankHolder,
  qrisNote: mosque.qrisNote,
  categories: ['Infaq Masjid', 'Operasional', 'Pembangunan', 'Jumat Berkah', 'Santunan Yatim'],
}

export async function GET() {
  if (!canUseSupabaseAdmin()) {
    return NextResponse.json({ ok: true, source: 'fallback-local', data: fallbackDonation })
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('donation_accounts')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (error || !data?.length) {
    return NextResponse.json({ ok: true, source: 'fallback-local', message: error?.message, data: fallbackDonation })
  }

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
    .from('donation_accounts')
    .update({ ...body, updated_at: new Date().toISOString() })
    .eq('id', body.id)
    .select()
    .single()

  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', data })
}
