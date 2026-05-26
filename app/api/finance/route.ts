import { NextResponse } from 'next/server'
import { financeReports } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

type FinanceItem = {
  type: string
  amount: number
  [key: string]: unknown
}

function summary(items: FinanceItem[]) {
  const income = items
    .filter((item) => item.type === 'Pemasukan')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  const expense = items
    .filter((item) => item.type === 'Pengeluaran')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  return { income, expense, balance: income - expense }
}

export async function GET() {
  if (!canUseSupabaseAdmin()) {
    return NextResponse.json({
      ok: true,
      source: 'fallback-local',
      summary: summary(financeReports),
      data: financeReports,
    })
  }

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('finance_reports')
    .select('*')
    .order('transaction_date', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({
      ok: true,
      source: 'fallback-local',
      message: error.message,
      summary: summary(financeReports),
      data: financeReports,
    })
  }

  const items = (data || []) as FinanceItem[]
  return NextResponse.json({ ok: true, source: 'supabase', summary: summary(items), data: items })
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
    .from('finance_reports')
    .insert({
      type: body.type,
      title: body.title,
      amount: Number(body.amount || 0),
      description: body.description,
      transaction_date: body.transaction_date || body.date,
      proof_url: body.proof_url || body.proofUrl,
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
    .from('finance_reports')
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
  const { error } = await supabase.from('finance_reports').delete().eq('id', id)
  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', id })
}
