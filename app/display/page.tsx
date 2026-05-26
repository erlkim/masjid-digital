import { CalendarClock, Megaphone, Moon, QrCode } from 'lucide-react'
import { getAnnouncements, getDonationAccounts, getEvents, getMosqueProfile, getPrayerTimes } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function DisplayPage() {
  const [mosque, prayerTimes, announcements, events, accounts] = await Promise.all([
    getMosqueProfile(),
    getPrayerTimes(),
    getAnnouncements(),
    getEvents(),
    getDonationAccounts(),
  ])
  const nextEvent = events[0]
  const primaryAccount = accounts[0]

  return (
    <main className="min-h-screen overflow-hidden bg-mosque-950 p-6 text-white">
      <div className="grid min-h-[calc(100vh-48px)] gap-6 lg:grid-cols-[1.2fr_.8fr]">
        <section className="rounded-[2rem] border-4 border-gold bg-mosque-900 p-8 shadow-[10px_10px_0_#facc15]">
          <p className="text-lg font-black uppercase text-gold">Display Masjid</p>
          <h1 className="mt-3 text-5xl font-black md:text-7xl">{mosque.name}</h1>
          <p className="mt-4 text-2xl font-bold text-mosque-100">{mosque.address}</p>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {prayerTimes.map((item) => (
              <div key={item.name} className="rounded-3xl border-4 border-white bg-white p-5 text-mosque-950">
                <p className="text-xl font-black uppercase text-mosque-700">{item.name}</p>
                <p className="mt-2 text-5xl font-black">{item.time}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6">
          <div className="rounded-[2rem] border-4 border-gold bg-gold p-6 text-mosque-950 shadow-[8px_8px_0_#ffffff]">
            <div className="flex items-center gap-3">
              <CalendarClock />
              <h2 className="text-3xl font-black">Kajian Terdekat</h2>
            </div>
            <h3 className="mt-4 text-4xl font-black">{nextEvent?.title || 'Belum ada agenda'}</h3>
            <p className="mt-2 text-xl font-bold">{nextEvent?.speaker || '-'} • {nextEvent?.date || '-'} • {nextEvent?.time || '-'}</p>
          </div>

          <div className="rounded-[2rem] border-4 border-white bg-white p-6 text-mosque-950">
            <div className="flex items-center gap-3">
              <Megaphone />
              <h2 className="text-3xl font-black">Pengumuman</h2>
            </div>
            <div className="mt-4 space-y-3">
              {announcements.slice(0, 3).map((item) => (
                <div key={item.slug} className="rounded-2xl bg-mosque-100 p-4">
                  <p className="text-xl font-black">{item.title}</p>
                  <p className="font-semibold">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border-4 border-gold bg-mosque-800 p-6">
            <div className="flex items-center gap-3 text-gold">
              <QrCode />
              <h2 className="text-3xl font-black">Donasi Masjid</h2>
            </div>
            <p className="mt-4 text-2xl font-black">{primaryAccount?.bank_name || mosque.bankName}</p>
            <p className="text-4xl font-black text-gold">{primaryAccount?.account_number || mosque.bankAccount}</p>
            <p className="text-xl font-bold">a.n. {primaryAccount?.account_holder || mosque.bankHolder}</p>
          </div>
        </section>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gold px-6 py-3 text-2xl font-black text-mosque-950">
        <Moon /> Jaga sholat berjamaah, makmurkan masjid, dan dukung program kebaikan bersama.
      </div>
    </main>
  )
}
