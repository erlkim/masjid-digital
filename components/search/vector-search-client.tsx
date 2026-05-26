'use client'

import Link from 'next/link'
import { FormEvent, useMemo, useState } from 'react'
import { Loader2, Search, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { VectorSearchResult, VectorSearchType } from '@/lib/vector-search'

const typeOptions: { label: string; value: VectorSearchType }[] = [
  { label: 'Ayat', value: 'ayat' },
  { label: 'Tafsir', value: 'tafsir' },
  { label: 'Doa', value: 'doa' },
  { label: 'Surat', value: 'surat' },
]

const examples = [
  'ayat tentang sabar',
  'doa sebelum tidur',
  'berbakti kepada orang tua',
  'keutamaan Ramadhan',
  'larangan riba',
]

function typeLabel(type: string) {
  if (type === 'ayat') return 'Ayat'
  if (type === 'tafsir') return 'Tafsir'
  if (type === 'doa') return 'Doa'
  if (type === 'surat') return 'Surat'
  return type
}

function scoreLabel(score: number) {
  if (!score) return ''
  return `${Math.round(score * 100)}% relevan`
}

export function VectorSearchClient() {
  const [query, setQuery] = useState('ayat tentang sabar')
  const [types, setTypes] = useState<VectorSearchType[]>(['ayat', 'tafsir', 'doa'])
  const [results, setResults] = useState<VectorSearchResult[]>([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const activeTypeText = useMemo(() => types.map(typeLabel).join(', '), [types])

  function toggleType(type: VectorSearchType) {
    setTypes((current) => {
      if (current.includes(type)) {
        const next = current.filter((item) => item !== type)
        return next.length ? next : current
      }
      return [...current, type]
    })
  }

  async function submitSearch(event?: FormEvent<HTMLFormElement>, forcedQuery?: string) {
    event?.preventDefault()
    const cleanQuery = (forcedQuery || query).trim()

    if (cleanQuery.length < 2) {
      setMessage('Tulis kata pencarian minimal 2 huruf.')
      return
    }

    setLoading(true)
    setMessage('')
    setHasSearched(true)

    try {
      const response = await fetch('/api/search/vector', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: cleanQuery,
          limit: 10,
          types,
          minScore: 0.35,
        }),
      })

      const payload = await response.json()
      setResults(Array.isArray(payload.results) ? payload.results : [])
      setMessage(payload.message || '')
    } catch {
      setResults([])
      setMessage('Pencarian belum bisa diproses. Coba lagi beberapa saat lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-6 sm:mt-8">
      <Card className="bg-white">
        <form onSubmit={submitSearch} className="space-y-5">
          <div>
            <label className="text-sm font-black uppercase text-mosque-700">Cari dengan bahasa natural</label>
            <div className="mt-2 flex flex-col gap-3 md:flex-row">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Contoh: ayat tentang sabar, doa sebelum tidur..."
                className="min-h-14 flex-1 rounded-2xl border-2 border-mosque-900 bg-mosque-50 px-4 text-base font-bold outline-none focus:bg-white focus:ring-4 focus:ring-gold/40"
              />
              <Button type="submit" disabled={loading} className="min-h-14 md:min-w-44">
                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Search className="mr-2 h-5 w-5" />}
                Cari
              </Button>
            </div>
          </div>

          <div>
            <p className="text-sm font-black text-mosque-900">Filter: {activeTypeText}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {typeOptions.map((option) => {
                const active = types.includes(option.value)
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => toggleType(option.value)}
                    className={`rounded-full border-2 border-mosque-900 px-4 py-2 text-sm font-black transition ${active ? 'bg-gold text-mosque-950 shadow-[3px_3px_0_#052e16]' : 'bg-white text-mosque-900'}`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-black uppercase text-mosque-700">Contoh pencarian</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {examples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setQuery(example)
                    submitSearch(undefined, example)
                  }}
                  className="rounded-full border-2 border-mosque-900 bg-mosque-50 px-3 py-1.5 text-xs font-black text-mosque-900 hover:bg-gold"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </form>
      </Card>

      {message ? (
        <div className="mt-5 rounded-3xl border-2 border-mosque-900 bg-gold/30 p-4 text-sm font-bold text-mosque-900">
          {message}
        </div>
      ) : null}

      <div className="mt-6 sm:mt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-2xl font-black text-mosque-950">Hasil Pencarian</h2>
          <span className="rounded-full border-2 border-mosque-900 bg-white px-4 py-2 text-xs font-black text-mosque-700">
            {results.length} hasil
          </span>
        </div>

        {!loading && hasSearched && results.length === 0 ? (
          <Card>
            <p className="font-bold text-mosque-900/70">Belum ada hasil yang cocok. Coba kata lain seperti “doa sebelum tidur” atau “ayat tentang sabar”.</p>
          </Card>
        ) : null}

        <div className="grid gap-5">
          {results.map((result) => (
            <Card key={result.id} className="overflow-hidden">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-800">{typeLabel(result.type)}</span>
                    {scoreLabel(result.score) ? <span className="rounded-full bg-gold px-3 py-1 text-xs font-black text-mosque-950">{scoreLabel(result.score)}</span> : null}
                    {result.relevance ? <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-mosque-700">{result.relevance}</span> : null}
                  </div>
                  <h3 className="mt-3 text-2xl font-black text-mosque-950">{result.title}</h3>
                  {result.subtitle ? <p className="mt-1 text-sm font-bold text-mosque-700">{result.subtitle}</p> : null}
                </div>
                <Link href={result.href} className="rounded-2xl border-2 border-mosque-900 bg-mosque-700 px-4 py-3 text-center text-sm font-black text-white shadow-[4px_4px_0_#052e16]">
                  Buka
                </Link>
              </div>

              {result.arabic ? (
                <p dir="rtl" className="arabic-reader mt-5">
                  {result.arabic}
                </p>
              ) : null}

              {result.latin ? <p className="mt-4 text-sm font-bold italic leading-7 text-mosque-900/70">{result.latin}</p> : null}
              {result.translation ? <p className="mt-3 text-base font-semibold leading-8 text-mosque-950/80">{result.translation}</p> : null}
              {result.content ? <p className="mt-3 rounded-2xl bg-mosque-50 p-4 text-sm font-semibold leading-7 text-mosque-900/75">{result.content}</p> : null}
              {result.source ? <p className="mt-3 text-xs font-bold text-mosque-700">Sumber: {result.source}</p> : null}
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-3xl border-2 border-mosque-900 bg-mosque-50 p-5 text-sm font-semibold leading-7 text-mosque-900/75">
        <div className="flex items-center gap-2 font-black text-mosque-950"><Sparkles size={18} /> Catatan</div>
        <p className="mt-2">Fitur ini membantu menemukan rujukan Al-Qur’an, tafsir, dan doa berdasarkan makna. Untuk keputusan ibadah dan hukum, tetap rujuk ustadz/pengurus masjid.</p>
      </div>
    </div>
  )
}
