import { Card } from '@/components/ui/card'
import { getDutySchedules } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function JadwalPetugasPage() {
  const schedules = await getDutySchedules()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Jadwal Petugas</p>
      <h1 className="mt-2 text-4xl font-black">Imam, Khatib, Muadzin</h1>
      <p className="mt-3 max-w-2xl font-semibold text-mosque-900/75">Jadwal petugas ibadah Masjid Nurussuhudin, Kab. Blitar.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {schedules.map((item) => (
          <Card key={item.id || `${item.schedule_date}-${item.title}`} className="bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-black uppercase text-mosque-700">{item.schedule_date || '-'}</p>
                <h2 className="mt-1 text-2xl font-black">{item.title}</h2>
              </div>
              <span className="rounded-full border-2 border-mosque-900 bg-gold px-3 py-1 text-sm font-black">{item.prayer_name || 'Agenda'}</span>
            </div>
            <div className="mt-5 grid gap-3 text-sm font-bold sm:grid-cols-2">
              <p>Imam: <span className="font-black">{item.imam || '-'}</span></p>
              <p>Muadzin: <span className="font-black">{item.muadzin || '-'}</span></p>
              <p>Khatib: <span className="font-black">{item.khatib || '-'}</span></p>
              <p>Bilal: <span className="font-black">{item.bilal || '-'}</span></p>
            </div>
            {item.notes ? <p className="mt-4 rounded-2xl bg-mosque-50 p-4 text-sm font-semibold text-mosque-900/75">{item.notes}</p> : null}
          </Card>
        ))}
      </div>
    </section>
  )
}
