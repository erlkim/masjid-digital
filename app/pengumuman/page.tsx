import { Card } from '@/components/ui/card'
import { getAnnouncements } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function PengumumanPage() {
  const announcements = await getAnnouncements()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Informasi DKM</p>
      <h1 className="mt-2 text-4xl font-black">Pengumuman</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {announcements.map((item) => (
          <Card key={item.slug} className="bg-gold">
            <p className="text-xs font-black uppercase">{item.date}</p>
            <h2 className="mt-3 text-2xl font-black">{item.title}</h2>
            <p className="mt-3 leading-7 font-semibold">{item.description}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
