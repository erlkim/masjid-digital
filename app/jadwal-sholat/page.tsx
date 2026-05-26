import { Card } from '@/components/ui/card'
import { getMosqueProfile, getPrayerTimes } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function JadwalSholatPage() {
  const [mosque, prayerTimes] = await Promise.all([getMosqueProfile(), getPrayerTimes()])

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Jadwal Sholat</p>
      <h1 className="mt-2 text-4xl font-black">Jadwal Sholat Hari Ini</h1>
      <p className="mt-3 font-semibold text-mosque-900/75">Lokasi: {mosque.city}. Data membaca Supabase manual jika sudah diisi dari admin/schema.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {prayerTimes.map((item) => (
          <Card key={item.name} className="bg-white">
            <p className="text-sm font-black uppercase text-mosque-700">{item.name}</p>
            <p className="mt-2 text-5xl font-black">{item.time}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-8 bg-gold">
        <h2 className="text-2xl font-black">Catatan Produksi</h2>
        <p className="mt-2 font-semibold">Untuk mode produksi, isi jadwal dari admin Supabase atau hubungkan ke API jadwal sholat eksternal.</p>
      </Card>
    </section>
  )
}
