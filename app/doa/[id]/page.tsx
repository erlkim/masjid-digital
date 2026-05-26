import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BookHeart, Copy, ExternalLink } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getDoaDetail } from '@/lib/doa'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const response = await getDoaDetail(id)
  return {
    title: response.data ? response.data.title : 'Doa Harian',
    description: response.data?.translation || 'Doa dan dzikir harian Masjid Nurussuhudin.',
  }
}

export default async function DoaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const response = await getDoaDetail(id)
  const doa = response.data

  if (!doa) notFound()

  const shareText = `${doa.title}\n\n${doa.arabic}\n\n${doa.latin}\n\n${doa.translation}\n${doa.source ? `\nSumber: ${doa.source}` : ''}`

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-5 sm:py-10">
      <ButtonLink href="/doa" variant="outline" className="shadow-none">← Kembali ke Daftar Doa</ButtonLink>

      <Card className="mt-6 bg-white">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gold px-3 py-1 text-xs font-black text-mosque-950">#{doa.id}</span>
          <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-800">{doa.group}</span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-950">Doa harian</span>
        </div>

        <div className="mt-5 flex items-start gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-mosque-900 bg-gold shadow-[4px_4px_0_#052e16]">
            <BookHeart className="h-7 w-7 text-mosque-950" />
          </div>
          <div>
            <p className="text-sm font-black uppercase text-mosque-700">Doa & Dzikir</p>
            <h1 className="text-3xl font-black leading-tight text-mosque-950 sm:text-4xl">{doa.title}</h1>
          </div>
        </div>

        {doa.arabic ? (
          <p dir="rtl" className="arabic-reader mt-8">
            {doa.arabic}
          </p>
        ) : null}

        {doa.latin ? (
          <div className="mt-6 rounded-3xl border-2 border-mosque-900 bg-gold/40 p-5">
            <p className="text-sm font-black uppercase text-mosque-700">Latin</p>
            <p className="mt-2 text-base font-black italic leading-8 sm:text-lg text-mosque-950">{doa.latin}</p>
          </div>
        ) : null}

        {doa.translation ? (
          <div className="mt-6 rounded-3xl border-2 border-mosque-900 bg-white p-5">
            <p className="text-sm font-black uppercase text-mosque-700">Arti Bahasa Indonesia</p>
            <p className="mt-2 text-base font-semibold leading-8 sm:text-lg sm:leading-9 text-mosque-900">{doa.translation}</p>
          </div>
        ) : null}

        {doa.source ? (
          <div className="mt-6 rounded-2xl border-2 border-emerald-900 bg-emerald-50 p-4 text-sm font-bold leading-7 text-emerald-950">
            <span className="font-black">Sumber:</span> {doa.source}
          </div>
        ) : null}

        {doa.tags.length ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {doa.tags.map((tag) => (
              <Link key={tag} href={`/doa?tag=${encodeURIComponent(tag)}`} className="rounded-full border-2 border-mosque-900 bg-mosque-50 px-3 py-1 text-xs font-black text-mosque-800">
                #{tag}
              </Link>
            ))}
          </div>
        ) : null}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-mosque-900 bg-gold px-5 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16] transition hover:-translate-y-0.5">
            <ExternalLink size={18} /> Bagikan WhatsApp
          </Link>
          <button type="button" className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-2xl border-2 border-mosque-900 bg-mosque-50 px-5 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16]" title="Gunakan fitur salin dari browser jika diperlukan">
            <Copy size={18} /> Salin Manual
          </button>
        </div>
      </Card>
    </section>
  )
}
