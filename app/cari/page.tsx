import { Search, Sparkles } from 'lucide-react'
import { VectorSearchClient } from '@/components/search/vector-search-client'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Cari Ayat, Tafsir & Doa',
  description: 'Pencarian cerdas ayat Al-Qur’an, tafsir, dan doa dengan bahasa natural.',
}

export default function SearchPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-[2rem] border-4 border-mosque-900 bg-mosque-700 p-6 text-white shadow-brutal md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-white bg-gold text-mosque-950">
            <Search />
          </span>
          <div>
            <p className="text-sm font-black uppercase text-gold">Pencarian Cerdas</p>
            <h1 className="text-4xl font-black md:text-5xl">Cari Ayat, Tafsir & Doa</h1>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-base font-semibold leading-8 text-white/85">
          Ketik tema dengan bahasa natural. Contoh: “ayat tentang sabar”, “doa sebelum tidur”, atau “berbakti kepada orang tua”.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-black">
          <span className="rounded-full border-2 border-white bg-white px-4 py-2 text-mosque-900">Ayat</span>
          <span className="rounded-full border-2 border-white bg-gold px-4 py-2 text-mosque-950">Tafsir</span>
          <span className="rounded-full border-2 border-white bg-white px-4 py-2 text-mosque-900">Doa</span>
          <span className="inline-flex items-center gap-1 rounded-full border-2 border-white bg-white px-4 py-2 text-mosque-900"><Sparkles size={14} /> Semantik</span>
        </div>
      </div>

      <VectorSearchClient />
    </section>
  )
}
