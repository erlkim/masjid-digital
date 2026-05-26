import Link from 'next/link'
import { BookOpen, ExternalLink, FileText } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getIslamicBooks } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Kitab Islam',
  description: 'Perpustakaan kitab Islam Masjid Nurussuhudin Kab. Blitar untuk rujukan Al-Qur’an, hadis, fiqih, aqidah, akhlak, dan sirah.',
}

export default async function KitabPage() {
  const books = await getIslamicBooks()
  const categories = Array.from(new Set(books.map((book) => book.category || 'Kitab')))

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-[2rem] border-4 border-mosque-900 bg-mosque-700 p-6 text-white shadow-brutal md:p-8">
        <p className="text-sm font-black uppercase text-gold">Perpustakaan Masjid</p>
        <h1 className="mt-2 text-4xl font-black md:text-5xl">Kitab Islam</h1>
        <p className="mt-3 max-w-3xl text-base font-semibold text-white/85">
          Kumpulan referensi kitab untuk kajian, TPQ, majelis ilmu, dan pembelajaran jamaah Masjid Nurussuhudin. Kitab kuning memakai PDF Arab dari sumber publik/wakaf, dilengkapi ringkasan Bahasa Indonesia.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <span key={category} className="rounded-full border-2 border-mosque-900 bg-gold px-4 py-2 text-xs font-black text-mosque-950 shadow-[3px_3px_0_#052e16]">
            {category}
          </span>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <Card key={book.slug || book.id} className="flex flex-col bg-white">
            {book.cover_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={book.cover_url} alt={book.title} className="mb-4 h-44 w-full rounded-2xl border-2 border-mosque-900 object-cover" />
            ) : (
              <div className="mb-4 grid h-44 place-items-center rounded-2xl border-2 border-mosque-900 bg-mosque-50">
                <BookOpen className="h-14 w-14 text-mosque-700" />
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-800">{book.category || 'Kitab'}</span>
              {book.level ? <span className="rounded-full bg-gold px-3 py-1 text-xs font-black text-mosque-900">{book.level}</span> : null}
            </div>

            <h2 className="mt-4 text-2xl font-black text-mosque-950">{book.title}</h2>
            {book.author ? <p className="mt-1 text-sm font-black text-mosque-700">{book.author}</p> : null}
            <p className="mt-3 flex-1 text-sm font-semibold text-mosque-900/75">{book.description}</p>
            {book.summary_id ? <p className="mt-3 rounded-2xl bg-mosque-50 p-3 text-sm font-bold leading-6 text-mosque-900/80">{book.summary_id}</p> : null}
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-black">
              {book.language ? <span className="rounded-full bg-mosque-100 px-3 py-1 text-mosque-800">Bahasa: {book.language}</span> : null}
              {book.source_label ? <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900">Sumber: {book.source_label}</span> : null}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink href={book.slug === 'al-quranul-karim' ? '/kitab/quran' : `/kitab/${book.slug}`} variant="outline" className="shadow-none">{book.slug === 'al-quranul-karim' ? 'Buka Ayat' : 'Baca Kitab'}</ButtonLink>
              {book.file_url ? (
                <Link href={book.file_url} className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-mosque-700 px-4 py-3 text-sm font-black text-white shadow-none">
                  <FileText size={16} /> PDF
                </Link>
              ) : null}
              {book.external_url && book.slug !== 'al-quranul-karim' ? (
                <Link href={book.external_url} className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-gold px-4 py-3 text-sm font-black text-mosque-950 shadow-none">
                  <ExternalLink size={16} /> Baca
                </Link>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
