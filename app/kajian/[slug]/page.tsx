import { notFound } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { getEventBySlug } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function KajianDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) notFound()

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <Card>
        <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-700">{event.category}</span>
        <h1 className="mt-4 text-4xl font-black">{event.title}</h1>
        <div className="mt-5 grid gap-3 rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-4 font-bold md:grid-cols-2">
          <p>Pemateri: {event.speaker || '-'}</p>
          <p>Waktu: {event.date || '-'}, {event.time || '-'}</p>
          <p className="md:col-span-2">Lokasi: {event.location || '-'}</p>
        </div>
        {event.poster_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={event.poster_url} alt={event.title} className="mt-6 w-full rounded-2xl border-2 border-mosque-900" />
        ) : null}
        <p className="mt-6 leading-8 text-mosque-900/75">{event.description}</p>
      </Card>
    </section>
  )
}
