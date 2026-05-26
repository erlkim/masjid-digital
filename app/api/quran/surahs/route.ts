import { NextResponse } from 'next/server'
import { getQuranSurahs } from '@/lib/quran'

export const dynamic = 'force-dynamic'

export async function GET() {
  const data = await getQuranSurahs()
  return NextResponse.json({ ok: true, source: 'equran', data })
}
