import { NextResponse } from 'next/server'
import { events } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  if (canUseSupabaseAdmin()) {
    const supabase = createSupabaseAdmin()
    const { data, error } = await supabase.from('events').select('*').eq('slug', slug).maybeSingle()
    if (!error && data) return NextResponse.json({ ok: true, source: 'supabase', data })
  }

  const event = events.find((item) => item.slug === slug)
  if (!event) return NextResponse.json({ ok: false, message: 'Kajian tidak ditemukan' }, { status: 404 })

  return NextResponse.json({ ok: true, source: 'fallback-local', data: event })
}
