import { NextResponse } from 'next/server'
import { mosque } from '@/data/site'
import { createSupabaseAdmin } from '@/lib/supabase'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json({
    ok: true,
    data: {
      address: mosque.address,
      phone: mosque.phone,
      whatsapp: mosque.whatsapp,
      email: mosque.email,
      mapUrl: mosque.mapUrl,
    },
  })
}

export async function POST(request: Request) {
  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const body = await request.json().catch(() => null)
  if (!body) return errorResponse('Body tidak valid.', 400)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('contact_messages')
    .insert({
      name: body.name,
      phone: body.phone,
      email: body.email,
      message: body.message,
      status: 'new',
    })
    .select()
    .single()

  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', data })
}
