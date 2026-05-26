import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BookOpen, ChevronLeft, ChevronRight, Headphones } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getQuranSurah } from '@/lib/quran'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params
  const surah = await getQuranSurah(Number(number))

  return {
    title: surah ? `${surah.latinName} - Al-Qur’an` : 'Al-Qur’an',
    description: surah ? `Baca surat ${surah.latinName} lengkap dengan ayat Arab, latin, terjemah, dan audio.` : 'Baca Al-Qur’an.',
  }
}

export default async function QuranSurahPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params
  const surahNumber = Number(number)
  const surah = await getQuranSurah(surahNumber)

  if (!surah) notFound()

  const previous = surah.number > 1 ? surah.number - 1 : null
  const next = surah.number < 114 ? surah.number + 1 : null

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/kitab/quran" variant="outline" className="shadow-none">← Semua Surat</ButtonLink>
        <ButtonLink href="/kitab" variant="outline" className="shadow-none">Daftar Kitab</ButtonLink>
      </div>

      <Card className="mt-6 overflow-hidden bg-white p-0">
        <div className="border-b-2 border-mosque-900 bg-mosque-700 p-6 text-white md:p-8">
          <p className="text-sm font-black uppercase text-gold">Surat ke-{surah.number}</p>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-black md:text-5xl">{surah.latinName}</h1>
              <p className="mt-2 text-base font-bold text-white/85">{surah.translation}</p>
            </div>
            <p dir="rtl" className="text-5xl font-black leading-tight">{surah.name}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-black">
            <span className="rounded-full bg-white px-3 py-1 text-mosque-900">{surah.numberOfAyahs} ayat</span>
            {surah.revelationPlace ? <span className="rounded-full bg-gold px-3 py-1 text-mosque-950">{surah.revelationPlace}</span> : null}
          </div>
        </div>

        {surah.ayahs.length ? (
          <div className="divide-y-2 divide-mosque-100 p-4 md:p-6">
            {surah.ayahs.map((ayah) => {
              const audioUrl = ayah.audio ? Object.values(ayah.audio)[0] : ''

              return (
                <article key={ayah.number} id={`ayat-${ayah.number}`} className="scroll-mt-24 py-6">
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-mosque-900 bg-gold text-sm font-black text-mosque-950">
                      {ayah.number}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p dir="rtl" className="font-serif text-3xl font-bold leading-[2.4] text-mosque-950 md:text-4xl">
                        {ayah.arabic}
                      </p>

                      {ayah.latin ? (
                        <p className="mt-4 text-sm font-bold italic leading-7 text-mosque-900/70">
                          {ayah.latin}
                        </p>
                      ) : null}

                      {ayah.translation ? (
                        <p className="mt-3 text-base font-semibold leading-8 text-mosque-950/80">
                          {ayah.translation}
                        </p>
                      ) : null}

                      {audioUrl ? (
                        <div className="mt-4 rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-3">
                          <div className="mb-2 flex items-center gap-2 text-xs font-black text-mosque-800">
                            <Headphones size={16} /> Audio ayat
                          </div>
                          <audio controls preload="none" src={audioUrl} className="w-full" />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="p-8 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-mosque-700" />
            <h2 className="mt-4 text-2xl font-black text-mosque-950">Ayat belum tersedia offline</h2>
            <p className="mt-2 font-semibold text-mosque-900/70">
              Coba refresh halaman. Data ayat lengkap diambil otomatis dari EQuran saat koneksi API tersedia.
            </p>
          </div>
        )}
      </Card>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {previous ? (
          <Link href={`/kitab/quran/${previous}`} className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-white px-5 py-3 text-sm font-black text-mosque-900 shadow-[4px_4px_0_#052e16]">
            <ChevronLeft size={18} /> Surat sebelumnya
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/kitab/quran/${next}`} className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-gold px-5 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16]">
            Surat berikutnya <ChevronRight size={18} />
          </Link>
        ) : null}
      </div>
    </section>
  )
}
