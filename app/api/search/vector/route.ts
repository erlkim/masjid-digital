import { NextResponse } from 'next/server'
import { searchEquranVector, type VectorSearchType } from '@/lib/vector-search'

export const dynamic = 'force-dynamic'

const allowedTypes = new Set(['surat', 'ayat', 'tafsir', 'doa'])

function normalizeTypes(value: unknown): VectorSearchType[] {
  const list = Array.isArray(value) ? value : typeof value === 'string' ? value.split(',') : []
  const clean = list.map((item) => String(item).trim()).filter((item) => allowedTypes.has(item)) as VectorSearchType[]
  return clean.length ? clean : ['ayat', 'tafsir', 'doa']
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    provider: 'EQuran Vector API',
    endpoint: '/api/search/vector',
    method: 'POST',
    body: {
      query: 'ayat tentang sabar',
      limit: 8,
      types: ['ayat', 'tafsir', 'doa'],
      minScore: 0.35,
    },
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({})) as Record<string, unknown>
    const query = String(body.query || body.cari || '').trim()
    const limit = Number(body.limit || body.batas || 8)
    const minScore = Number(body.minScore || body.skorMin || 0.35)
    const types = normalizeTypes(body.types || body.tipe)

    const result = await searchEquranVector({ query, limit, minScore, types })
    const status = result.ok ? 200 : 400
    return NextResponse.json(result, { status })
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        source: 'equran-vector-error',
        provider: 'EQuran Vector API',
        message: error instanceof Error ? error.message : 'Pencarian cerdas sedang tidak tersedia.',
        query: '',
        count: 0,
        results: [],
      },
      { status: 503 }
    )
  }
}
