export type VectorSearchType = 'surat' | 'ayat' | 'tafsir' | 'doa'

export type VectorSearchResult = {
  id: string
  type: VectorSearchType | string
  score: number
  relevance: string
  title: string
  subtitle: string
  arabic: string
  latin: string
  translation: string
  content: string
  source: string
  href: string
  raw?: unknown
}

export type VectorSearchResponse = {
  ok: boolean
  source: string
  provider: string
  query: string
  count: number
  results: VectorSearchResult[]
  message?: string
}

type RawVectorResult = {
  tipe?: string
  type?: string
  skor?: number
  score?: number
  relevansi?: string
  relevance?: string
  data?: Record<string, unknown>
}

type RawVectorResponse = {
  status?: string
  cari?: string
  query?: string
  jumlah?: number
  count?: number
  hasil?: RawVectorResult[]
  results?: RawVectorResult[]
  message?: string
}

const VECTOR_API_URL = (process.env.VECTOR_API_URL || 'https://equran.id/api/vector').replace(/\/$/, '')

function text(value: unknown, fallback = ''): string {
  if (value === null || value === undefined) return fallback
  if (Array.isArray(value)) return value.filter(Boolean).map((item) => text(item)).join(', ')
  if (typeof value === 'object') return fallback
  return String(value)
}

function number(value: unknown, fallback = 0): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

function firstText(data: Record<string, unknown>, keys: string[], fallback = '') {
  for (const key of keys) {
    const value = text(data[key])
    if (value) return value
  }
  return fallback
}

function buildHref(type: string, data: Record<string, unknown>) {
  const surahNumber = number(data.id_surat ?? data.surah_number ?? data.nomor_surat ?? data.number, 0)
  const ayahNumber = number(data.nomor_ayat ?? data.ayah_number ?? data.ayat, 0)
  const doaId = number(data.id ?? data.id_doa ?? data.doa_id, 0)

  if (type === 'doa' && doaId > 0) return `/doa/${doaId}`
  if ((type === 'ayat' || type === 'tafsir') && surahNumber > 0) {
    return ayahNumber > 0 ? `/kitab/quran/${surahNumber}#ayat-${ayahNumber}` : `/kitab/quran/${surahNumber}`
  }
  if (type === 'surat' && surahNumber > 0) return `/kitab/quran/${surahNumber}`
  return '/cari'
}

export function normalizeVectorResult(item: RawVectorResult, index: number): VectorSearchResult {
  const data = item.data || {}
  const type = text(item.tipe || item.type || 'ayat')
  const score = number(item.skor ?? item.score, 0)
  const relevance = text(item.relevansi || item.relevance || (score >= 0.75 ? 'tinggi' : score >= 0.5 ? 'sedang' : 'rendah'))

  const surahName = firstText(data, ['nama_surat', 'surah_name', 'namaSurat'])
  const surahArabic = firstText(data, ['nama_surat_arab', 'surah_arabic', 'namaSuratArab'])
  const ayahNumber = number(data.nomor_ayat ?? data.ayah_number ?? data.ayat, 0)
  const doaName = firstText(data, ['nama', 'title', 'judul'])
  const group = firstText(data, ['grup', 'group', 'kategori'])

  let title = firstText(data, ['title', 'judul', 'nama'])
  let subtitle = ''

  if (type === 'surat') {
    title = surahName || title || `Surat ${firstText(data, ['id_surat', 'number', 'nomor_surat'])}`
    subtitle = [surahArabic, firstText(data, ['arti', 'translation', 'terjemahan_id', 'deskripsi'])].filter(Boolean).join(' • ')
  } else if (type === 'ayat') {
    title = surahName && ayahNumber ? `${surahName}: ${ayahNumber}` : title || 'Ayat Al-Qur’an'
    subtitle = 'Ayat Al-Qur’an'
  } else if (type === 'tafsir') {
    title = surahName && ayahNumber ? `Tafsir ${surahName}: ${ayahNumber}` : title || 'Tafsir Ayat'
    subtitle = 'Tafsir Al-Qur’an'
  } else if (type === 'doa') {
    title = doaName || title || 'Doa & Dzikir'
    subtitle = group || 'Doa & Dzikir'
  }

  const arabic = firstText(data, ['teks_arab', 'ar', 'arabic', 'arab', 'ayat', 'doa'])
  const latin = firstText(data, ['teks_latin', 'tr', 'latin', 'transliterasi', 'transliteration'])
  const translation = firstText(data, ['terjemahan_id', 'idn', 'arti', 'artinya', 'terjemahan', 'translation'])
  const content = firstText(data, ['isi', 'content', 'deskripsi', 'tentang', 'keterangan'])
  const source = firstText(data, ['sumber', 'source', 'tentang'])

  return {
    id: `${type}-${index}-${firstText(data, ['id', 'id_surat', 'nomor_ayat'], String(index))}`,
    type,
    score,
    relevance,
    title,
    subtitle,
    arabic,
    latin,
    translation,
    content,
    source,
    href: buildHref(type, data),
    raw: item,
  }
}

export async function searchEquranVector({
  query,
  limit = 8,
  types = ['ayat', 'tafsir', 'doa'],
  minScore = 0.35,
}: {
  query: string
  limit?: number
  types?: VectorSearchType[]
  minScore?: number
}): Promise<VectorSearchResponse> {
  const cleanQuery = query.trim()
  const cleanLimit = Math.max(1, Math.min(Number(limit) || 8, 10))
  const cleanMinScore = Math.max(0, Math.min(Number(minScore) || 0, 1))
  const cleanTypes = types.length ? types : ['ayat', 'tafsir', 'doa']

  if (cleanQuery.length < 2) {
    return {
      ok: false,
      source: 'validation',
      provider: 'EQuran Vector API',
      query: cleanQuery,
      count: 0,
      results: [],
      message: 'Kata pencarian terlalu pendek.',
    }
  }

  const response = await fetch(VECTOR_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      cari: cleanQuery,
      batas: cleanLimit,
      tipe: cleanTypes,
      skorMin: cleanMinScore,
    }),
    next: {
      revalidate: 300,
    },
  })

  if (!response.ok) {
    throw new Error(`EQuran Vector API error ${response.status}`)
  }

  const raw = (await response.json()) as RawVectorResponse
  const rawResults = Array.isArray(raw.hasil) ? raw.hasil : Array.isArray(raw.results) ? raw.results : []
  const results = rawResults.map(normalizeVectorResult)

  return {
    ok: true,
    source: 'equran-vector',
    provider: 'EQuran Vector API',
    query: text(raw.cari || raw.query || cleanQuery, cleanQuery),
    count: results.length,
    results,
  }
}
