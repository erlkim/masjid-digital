import Link from 'next/link'
import { Search, BookOpen, ListOrdered } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getQuranSurahs } from '@/lib/quran'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Al-Qur’an 30 Juz',
  description: 'Baca Al-Qur’an lengkap 114 surat beserta ayat Arab, latin, terjemah, dan audio per ayat.',
}

export default async function QuranIndexPage() {
  const surahs = await getQuranSurahs()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-[2rem] border-4 border-mosque-900 bg-mosque-700 p-6 text-white shadow-brutal md:p-8">
        <p className="text-sm font-black uppercase text-gold">Kitab utama umat Islam</p>
        <h1 className="mt-2 text-4xl font-black md:text-5xl">Al-Qur’anul Karim</h1>
        <p className="mt-3 max-w-3xl text-base font-semibold text-white/85">
          Baca Al-Qur’an lengkap 114 surat. Setiap surat dibuka dengan seluruh ayat Arab, latin, terjemah Indonesia, dan audio jika tersedia.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm font-black">
          <span className="rounded-full border-2 border-white bg-white px-4 py-2 text-mosque-900">114 Surat</span>
          <span className="rounded-full border-2 border-white bg-gold px-4 py-2 text-mosque-950">6.236 Ayat</span>
          <span className="rounded-full border-2 border-white bg-white px-4 py-2 text-mosque-900">Arab + Latin + Terjemah</span>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border-2 border-mosque-900 bg-white p-4 shadow-[5px_5px_0_#052e16]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 font-black text-mosque-950">
            <Search className="h-5 w-5" />
            Pilih surat untuk membuka semua ayatnya.
          </div>
          <ButtonLink href="/kitab" variant="outline" className="shadow-none">← Kembali ke Kitab</ButtonLink>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {surahs.map((surah) => (
          <Link
            key={surah.number}
            href={`/kitab/quran/${surah.number}`}
            className="group rounded-3xl border-2 border-mosque-900 bg-white p-5 shadow-[5px_5px_0_#052e16] transition hover:-translate-y-1 hover:bg-mosque-50"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-mosque-900 bg-gold text-sm font-black text-mosque-950">
                  {surah.number}
                </div>
                <div>
                  <h2 className="text-xl font-black text-mosque-950 group-hover:text-mosque-700">{surah.latinName}</h2>
                  <p className="text-sm font-bold text-mosque-700">{surah.translation}</p>
                </div>
              </div>
              <p dir="rtl" className="text-2xl font-black text-mosque-950">{surah.name}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs font-black">
              <span className="inline-flex items-center gap-1 rounded-full bg-mosque-100 px-3 py-1 text-mosque-800">
                <ListOrdered size={14} /> {surah.numberOfAyahs} ayat
              </span>
              {surah.revelationPlace ? <span className="rounded-full bg-gold px-3 py-1 text-mosque-950">{surah.revelationPlace}</span> : null}
              <span className="rounded-full bg-white px-3 py-1 text-mosque-800">Buka ayat →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
