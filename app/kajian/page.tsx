import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { getEvents } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function KajianPage() {
  const events = await getEvents()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Kajian & Kegiatan</p>
      <h1 className="mt-2 text-4xl font-black">Agenda Masjid</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {events.map((event) => (
          <Card key={event.slug}>
            <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-700">{event.category}</span>
            <h2 className="mt-4 text-2xl font-black">{event.title}</h2>
            <p className="mt-2 font-semibold text-mosque-900/75">{event.speaker}</p>
            <p className="font-semibold text-mosque-900/75">{event.date} • {event.time}</p>
            <p className="mt-3 text-sm leading-6 text-mosque-900/70">{event.description}</p>
            <Link href={`/kajian/${event.slug}`} className="mt-5 inline-flex rounded-xl border-2 border-mosque-900 bg-gold px-4 py-2 text-sm font-black shadow-[3px_3px_0_#052e16]">Buka Detail</Link>
          </Card>
        ))}
      </div>
    </section>
  )
}
