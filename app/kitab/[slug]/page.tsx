import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { BookOpen, ExternalLink, FileText, ListChecks, UploadCloud } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getIslamicBookBySlug, getIslamicBookSections, getIslamicBooks } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  if (slug === 'al-quranul-karim') {
    redirect('/kitab/quran')
  }

  const book = await getIslamicBookBySlug(slug)
  return {
    title: book ? book.title : 'Kitab Islam',
    description: book?.description || 'Detail kitab Islam Masjid Nurussuhudin.',
  }
}

export default async function KitabDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  if (slug === 'al-quranul-karim') {
    redirect('/kitab/quran')
  }

  const [book, sections, books] = await Promise.all([
    getIslamicBookBySlug(slug),
    getIslamicBookSections(slug),
    getIslamicBooks(),
  ])

  if (!book) notFound()

  const related = books.filter((item) => item.slug !== slug).slice(0, 3)
  const pdfUrl = book.file_url || ''
  const externalUrl = book.external_url || ''
  const hasFullReader = Boolean(pdfUrl || externalUrl)

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
      <ButtonLink href="/kitab" variant="outline" className="shadow-none">← Kembali ke Daftar Kitab</ButtonLink>

      <Card className="mt-6 bg-white">
        <div className="grid gap-6 md:grid-cols-[240px_1fr]">
          {book.cover_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={book.cover_url} alt={book.title} className="h-72 w-full rounded-3xl border-2 border-mosque-900 object-cover" />
          ) : (
            <div className="grid h-72 place-items-center rounded-3xl border-2 border-mosque-900 bg-mosque-50">
              <BookOpen className="h-20 w-20 text-mosque-700" />
            </div>
          )}

          <div>
            <p className="text-sm font-black uppercase text-mosque-700">{book.category || 'Kitab Islam'}</p>
            <h1 className="mt-2 text-3xl font-black leading-tight text-mosque-950 sm:text-4xl">{book.title}</h1>
            {book.author ? <p className="mt-2 text-lg font-black text-mosque-700">{book.author}</p> : null}
            <p className="mt-4 text-base font-semibold leading-8 text-mosque-900/75">{book.description}</p>
            {book.summary_id ? (
              <div className="mt-5 rounded-3xl border-2 border-mosque-900 bg-gold/40 p-5">
                <p className="text-sm font-black uppercase text-mosque-700">Ringkasan Bahasa Indonesia</p>
                <p className="mt-2 text-base font-semibold leading-8 text-mosque-950">{book.summary_id}</p>
              </div>
            ) : null}

            <div className="mt-5 grid gap-3 rounded-3xl border-2 border-mosque-900 bg-mosque-50 p-4 text-sm font-bold md:grid-cols-2">
              <p><span className="text-mosque-700">Bahasa:</span> {book.language || '-'}</p>
              <p><span className="text-mosque-700">Level:</span> {book.level || '-'}</p>
              <p><span className="text-mosque-700">Jumlah Materi:</span> {sections.length} bagian</p>
              <p><span className="text-mosque-700">Sumber:</span> {book.source_label || '-'}</p>
              <p><span className="text-mosque-700">Status:</span> {hasFullReader ? 'Bacaan lengkap tersedia' : 'Materi kajian tersedia'}</p>
            </div>

            {book.teacher_note ? (
              <div className="mt-5 rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-4 text-sm font-bold leading-7 text-mosque-900/80">
                <span className="font-black text-mosque-800">Catatan belajar:</span> {book.teacher_note}
              </div>
            ) : null}
            {book.license_note ? (
              <div className="mt-4 rounded-2xl border-2 border-emerald-900 bg-emerald-50 p-4 text-sm font-bold leading-7 text-emerald-950">
                <span className="font-black">Catatan sumber:</span> {book.license_note}
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              {pdfUrl ? (
                <Link href={pdfUrl} className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-mosque-700 px-5 py-3 text-sm font-black text-white shadow-[4px_4px_0_#052e16]">
                  <FileText size={18} /> Buka PDF
                </Link>
              ) : null}
              {externalUrl ? (
                <Link href={externalUrl} className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-gold px-5 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16]">
                  <ExternalLink size={18} /> Baca Online
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </Card>


      {pdfUrl ? (
        <Card className="mt-8 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase text-mosque-700">Bacaan Lengkap</p>
              <h2 className="text-2xl font-black text-mosque-950">PDF Arab {book.title}</h2>
            </div>
            <Link href={pdfUrl} target="_blank" className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-gold px-5 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16]">
              <FileText size={18} /> Buka Tab Baru
            </Link>
          </div>
          <div className="mt-5 overflow-hidden rounded-3xl border-2 border-mosque-900 bg-mosque-50">
            <iframe title={`PDF ${book.title}`} src={pdfUrl} className="h-[70vh] min-h-[520px] w-full" />
          </div>
        </Card>
      ) : externalUrl ? (
        <Card className="mt-8 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase text-mosque-700">Bacaan Lengkap</p>
              <h2 className="text-2xl font-black text-mosque-950">Buka Sumber Bacaan</h2>
            </div>
            <Link href={externalUrl} target="_blank" className="inline-flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-gold px-5 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16]">
              <ExternalLink size={18} /> Baca Online
            </Link>
          </div>
        </Card>
      ) : null}

      {sections.length ? (
        <>
          <div className="mt-10 rounded-[2rem] border-4 border-mosque-900 bg-mosque-700 p-6 text-white shadow-brutal">
            <div className="flex items-center gap-3">
              <ListChecks className="h-7 w-7 text-gold" />
              <div>
                <p className="text-sm font-black uppercase text-gold">Pembaca Kitab</p>
                <h2 className="text-3xl font-black">Isi {book.title}</h2>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {sections.map((section, index) => (
              <Card key={`${section.slug || section.title}-${index}`} className="bg-white">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-black text-mosque-950">Bagian {section.position || index + 1}</span>
                  {section.section_type ? <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-800">{section.section_type}</span> : null}
                </div>

                <h3 className="mt-4 text-2xl font-black text-mosque-950">{section.title}</h3>

                {section.arabic ? (
                  <p dir="rtl" className="arabic-reader mt-5">{section.arabic}</p>
                ) : null}
                {section.latin ? <p className="mt-4 rounded-2xl bg-gold/40 p-4 text-sm font-black italic text-mosque-950">{section.latin}</p> : null}
                {section.translation ? <p className="mt-4 rounded-2xl border-2 border-mosque-900 bg-white p-4 text-base font-semibold leading-8 text-mosque-900">{section.translation}</p> : null}
                {section.body ? <p className="mt-5 whitespace-pre-line text-base font-semibold leading-8 text-mosque-900/80">{section.body}</p> : null}
                {section.notes ? <div className="mt-5 rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-4 text-sm font-bold text-mosque-900/75">{section.notes}</div> : null}
              </Card>
            ))}
          </div>
        </>
      ) : !hasFullReader ? (
        <Card className="mt-8 bg-white">
          <h3 className="text-2xl font-black">Materi kitab sedang disiapkan</h3>
          <p className="mt-3 font-semibold text-mosque-900/75">Bacaan lengkap bisa dibuka melalui PDF atau link baca yang dikelola pengurus.</p>
          <div className="mt-5 flex items-center gap-2 rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-4 text-sm font-black text-mosque-900">
            <UploadCloud size={18} /> Upload PDF kitab dari Admin Kitab untuk menampilkan bacaan lengkap.
          </div>
        </Card>
      ) : null}

      {related.length ? (
        <div className="mt-10">
          <h2 className="text-2xl font-black">Kitab lainnya</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={item.slug === 'al-quranul-karim' ? '/kitab/quran' : `/kitab/${item.slug}`} className="rounded-3xl border-2 border-mosque-900 bg-white p-5 font-black shadow-[4px_4px_0_#052e16] transition hover:-translate-y-1">
                {item.title}
                <p className="mt-2 text-xs font-bold text-mosque-700">{item.category}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
