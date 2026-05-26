import { Moon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getFastingSchedule } from '@/lib/public-data'

export const metadata = {
  title: 'Jadwal Puasa dan Imsakiyah',
  description: 'Jadwal imsakiyah Ramadhan dan waktu berbuka wilayah Kab. Blitar, Jawa Timur.',
}

export const dynamic = 'force-dynamic'

export default async function JadwalPuasaPage() {
  const fasting = await getFastingSchedule()
  const today = fasting.data[0]

  return (
    <div className="bg-mosque-50">
      <section className="border-b-2 border-mosque-900 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-5 md:grid-cols-[1.1fr_.9fr] md:py-14">
          <div>
            <span className="inline-flex rounded-full border-2 border-mosque-900 bg-gold px-4 py-2 text-xs font-black uppercase tracking-wide shadow-[4px_4px_0_#052e16]">
              Imsakiyah Ramadhan
            </span>
            <h1 className="mt-6 text-3xl font-black leading-tight text-mosque-900 sm:text-4xl md:text-5xl">
              Jadwal Puasa Masjid
            </h1>
            <p className="mt-4 max-w-2xl text-base font-semibold text-mosque-900/75">
              Jadwal imsak, subuh, dan waktu berbuka untuk jamaah Masjid Nurussuhudin wilayah Kab. Blitar, Jawa Timur.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/donasi" variant="secondary">Dukung Takjil Masjid</ButtonLink>
            </div>
          </div>

          <Card className="bg-mosque-900 text-white">
            <div className="flex items-center gap-3">
              <Moon className="text-gold" />
              <div>
                <p className="text-xs font-black uppercase text-gold">Hari Pertama Ramadhan</p>
                <h2 className="text-2xl font-black">{today?.hijriDate || '-'}</h2>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border-2 border-white bg-white/10 p-4">
                <p className="text-xs font-black uppercase text-gold">Imsak</p>
                <p className="mt-1 text-3xl font-black">{today?.imsak || '-'}</p>
              </div>
              <div className="rounded-2xl border-2 border-white bg-gold p-4 text-mosque-900">
                <p className="text-xs font-black uppercase">Buka</p>
                <p className="mt-1 text-3xl font-black">{today?.maghrib || '-'}</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-mosque-100">
              Wilayah: {fasting.meta.province} — {fasting.meta.city}
            </p>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-10">
        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase text-mosque-700">{fasting.meta.hijriYear} / {fasting.meta.gregorianYear}</p>
            <h2 className="text-3xl font-black text-mosque-900">Jadwal Imsakiyah Ramadhan</h2>
            <p className="mt-2 text-sm font-semibold text-mosque-900/70">Wilayah: {fasting.meta.province} — {fasting.meta.city}</p>
          </div>
        </div>

        <div className="responsive-table-wrap">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-mosque-900 text-white">
              <tr>
                <th className="p-4">Hari</th>
                <th className="p-4">Hijriah</th>
                <th className="p-4">Masehi</th>
                <th className="p-4">Imsak</th>
                <th className="p-4">Subuh</th>
                <th className="p-4">Dzuhur</th>
                <th className="p-4">Ashar</th>
                <th className="p-4">Maghrib</th>
                <th className="p-4">Isya</th>
              </tr>
            </thead>
            <tbody>
              {fasting.data.map((item) => (
                <tr key={item.day} className="border-b border-mosque-100 last:border-b-0">
                  <td className="p-4 font-black">{item.day}</td>
                  <td className="p-4 font-bold">{item.hijriDate}</td>
                  <td className="p-4 font-semibold text-mosque-900/70">{item.gregorianDate}</td>
                  <td className="p-4 font-black text-mosque-700">{item.imsak}</td>
                  <td className="p-4">{item.subuh}</td>
                  <td className="p-4">{item.dzuhur}</td>
                  <td className="p-4">{item.ashar}</td>
                  <td className="p-4 font-black text-orange-600">{item.maghrib}</td>
                  <td className="p-4">{item.isya}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
