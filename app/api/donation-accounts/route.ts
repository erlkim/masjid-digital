import { NextResponse } from 'next/server'
import { mosque } from '@/data/site'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

const fallbackDonationAccounts = [
  {
    bank_name: mosque.bankName,
    account_number: mosque.bankAccount,
    account_holder: mosque.bankHolder,
    qris_url: '',
    category: 'Infaq Masjid',
    is_active: true,
  },
]

export async function GET() {
  if (!canUseSupabaseAdmin()) {
    return NextResponse.json({ ok: true, source: 'fallback-local', data: fallbackDonationAccounts })
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('donation_accounts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ ok: true, source: 'fallback-local', message: error.message, data: fallbackDonationAccounts })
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
    .from('donation_accounts')
    .insert({
      bank_name: body.bank_name || body.bankName,
      account_number: body.account_number || body.accountNumber,
      account_holder: body.account_holder || body.accountHolder,
      qris_url: body.qris_url || body.qrisUrl,
      category: body.category || 'Infaq Masjid',
      is_active: String(body.is_active ?? 'true') === 'true',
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
    is_active: body.is_active === undefined ? undefined : String(body.is_active) === 'true',
    updated_at: new Date().toISOString(),
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('donation_accounts')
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
  const { error } = await supabase.from('donation_accounts').delete().eq('id', id)
  if (error) return errorResponse(error.message)

  return NextResponse.json({ ok: true, source: 'supabase', id })
}
