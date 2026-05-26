import { NextResponse } from 'next/server'
import { getQuranSurah } from '@/lib/quran'

export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ number: string }> }) {
  const { number } = await params
  const surahNumber = Number(number)
  const data = await getQuranSurah(surahNumber)

  if (!data) {
    return NextResponse.json({ ok: false, message: 'Surat tidak ditemukan.' }, { status: 404 })
  }

  return NextResponse.json({ ok: true, source: 'equran', data })
}
