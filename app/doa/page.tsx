import Link from 'next/link'
import { BookHeart, Search, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getDoaList } from '@/lib/doa'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Doa Harian & Dzikir',
  description: 'Kumpulan doa dan dzikir harian berbahasa Arab, latin, terjemah Indonesia, dan referensi sumber untuk jamaah Masjid Nurussuhudin.',
}

export default async function DoaPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams
  const q = typeof params.q === 'string' ? params.q : ''
  const grup = typeof params.grup === 'string' ? params.grup : ''
  const tag = typeof params.tag === 'string' ? params.tag : ''
  const response = await getDoaList({ q, grup, tag })
  const featuredTags = response.meta.tags.slice(0, 14)
  const featuredGroups = response.meta.groups.slice(0, 12)

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-[2rem] border-4 border-mosque-900 bg-mosque-700 p-6 text-white shadow-brutal md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <BookHeart className="h-9 w-9 text-gold" />
          <div>
            <p className="text-sm font-black uppercase text-gold">Doa & Dzikir</p>
            <h1 className="text-4xl font-black md:text-5xl">Doa Harian Lengkap</h1>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-base font-semibold text-white/85">
          Kumpulan doa dan dzikir harian dengan teks Arab, latin, arti Indonesia, serta keterangan sumber. Disusun agar mudah dibaca jamaah dari HP maupun desktop.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm font-black">
          <span className="rounded-full border-2 border-white/30 bg-white/10 px-4 py-2">{response.meta.total} doa tersedia</span>
          <span className="rounded-full border-2 border-white/30 bg-white/10 px-4 py-2">Arab • Latin • Indonesia</span>
          <span className="rounded-full border-2 border-white/30 bg-white/10 px-4 py-2">Mudah dibaca jamaah</span>
        </div>
      </div>

      <Card className="mt-8 bg-white">
        <form className="grid gap-4 md:grid-cols-[1fr_220px_160px]">
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-black text-mosque-800"><Search size={16} /> Cari doa</span>
            <input name="q" defaultValue={q} placeholder="contoh: tidur, makan, safar, ampunan" className="w-full rounded-2xl border-2 border-mosque-900 px-4 py-3 font-bold outline-none focus:bg-mosque-50" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-black text-mosque-800">Grup</span>
            <select name="grup" defaultValue={grup} className="w-full rounded-2xl border-2 border-mosque-900 px-4 py-3 font-bold outline-none focus:bg-mosque-50">
              <option value="">Semua Grup</option>
              {featuredGroups.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <div className="flex items-end">
            <button className="w-full rounded-2xl border-2 border-mosque-900 bg-gold px-5 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16] transition hover:-translate-y-0.5" type="submit">
              Cari
            </button>
          </div>
        </form>

        {featuredTags.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/doa" className="rounded-full border-2 border-mosque-900 bg-white px-3 py-1 text-xs font-black">Semua</Link>
            {featuredTags.map((item) => (
              <Link key={item} href={`/doa?tag=${encodeURIComponent(item)}`} className="rounded-full border-2 border-mosque-900 bg-mosque-50 px-3 py-1 text-xs font-black text-mosque-800">
                #{item}
              </Link>
            ))}
          </div>
        ) : null}
      </Card>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {response.data.map((doa, index) => (
          <Card key={`${doa.id}-${index}`} className="bg-white">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-black text-mosque-950">#{doa.id}</span>
              <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-800">{doa.group}</span>
            </div>
            <h2 className="mt-4 text-2xl font-black text-mosque-950">{doa.title}</h2>
            {doa.arabic ? <p dir="rtl" className="arabic-reader mt-4">{doa.arabic}</p> : null}
            {doa.translation ? <p className="mt-4 line-clamp-3 text-sm font-semibold leading-7 text-mosque-900/75">{doa.translation}</p> : null}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              {doa.source ? <p className="text-xs font-black text-mosque-700">{doa.source}</p> : <span />}
              <ButtonLink href={`/doa/${encodeURIComponent(String(doa.id))}`} variant="secondary" className="shadow-none">Baca Lengkap</ButtonLink>
            </div>
          </Card>
        ))}
      </div>

      {!response.data.length ? (
        <Card className="mt-8 bg-white text-center">
          <Sparkles className="mx-auto h-10 w-10 text-mosque-700" />
          <h2 className="mt-3 text-2xl font-black">Doa tidak ditemukan</h2>
          <p className="mt-2 font-semibold text-mosque-900/70">Coba kata kunci lain atau buka semua daftar doa.</p>
          <ButtonLink href="/doa" variant="outline" className="mt-5 shadow-none">Reset Pencarian</ButtonLink>
        </Card>
      ) : null}
    </section>
  )
}
