import { BookHeart, CalendarClock, HandCoins, MapPin, Megaphone, Mic2, Moon, Search, WalletCards } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { financeSummary, getAnnouncements, getBanners, getEvents, getFastingSchedule, getFinanceReports, getMosqueProfile, getPrayerTimes } from '@/lib/public-data'
import { formatRupiah } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [mosque, prayerTimes, events, announcements, financeReports, fasting, banners] = await Promise.all([
    getMosqueProfile(),
    getPrayerTimes(),
    getEvents(),
    getAnnouncements(),
    getFinanceReports(),
    getFastingSchedule(),
    getBanners(),
  ])

  const { income, expense } = financeSummary(financeReports)
  const firstFastingDay = fasting.data[0]
  const activeBanner = banners[0]

  return (
    <div>
      <section className="relative overflow-hidden border-b-2 border-mosque-900 bg-mosque-100">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-2 border-mosque-900 bg-gold" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-5 md:grid-cols-[1.15fr_.85fr] md:py-16 lg:py-20">
          <div className="relative z-10">
            <span className="inline-flex rounded-full border-2 border-mosque-900 bg-white px-4 py-2 text-xs font-black uppercase tracking-wide shadow-[4px_4px_0_#052e16]">
              Website Resmi Masjid
            </span>
            <h1 className="mt-6 text-3xl font-black leading-tight text-mosque-900 sm:text-4xl md:text-6xl">
              {activeBanner?.title || mosque.name}
            </h1>
            <p className="mt-4 max-w-xl text-lg font-semibold text-mosque-900/80">
              {activeBanner?.description || `${mosque.tagline} Lihat jadwal sholat, kajian, pengumuman, donasi, dan laporan keuangan secara transparan.`}
            </p>
            <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
              <ButtonLink href={activeBanner?.target_url || '/jadwal-sholat'} variant="primary">Lihat Info Utama</ButtonLink>
              <ButtonLink href="/jadwal-puasa" variant="secondary">Jadwal Puasa</ButtonLink>
              <ButtonLink href="/doa" variant="outline">Doa Harian</ButtonLink>
              <ButtonLink href="/donasi" variant="outline">Donasi/Infaq</ButtonLink>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm font-bold text-mosque-900">
              <MapPin size={18} /> {mosque.address}
            </div>
          </div>
          <Card className="relative z-10 bg-white/90">
            {activeBanner?.image_url ? (
              <img src={activeBanner.image_url} alt={activeBanner.title} className="mb-5 h-56 w-full rounded-3xl border-2 border-mosque-900 object-cover" />
            ) : null}
            <div className="flex items-center gap-3">
              <CalendarClock className="text-mosque-700" />
              <div>
                <p className="text-xs font-black uppercase text-mosque-700">Hari ini</p>
                <h2 className="text-2xl font-black">Jadwal Sholat</h2>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {prayerTimes.map((item) => (
                <div key={item.name} className="rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-4">
                  <p className="text-xs font-black uppercase text-mosque-700">{item.name}</p>
                  <p className="mt-1 text-2xl font-black">{item.time}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-8 sm:grid-cols-2 sm:px-5 md:grid-cols-3 xl:grid-cols-6">
        <Card>
          <Mic2 className="mb-4 text-mosque-700" />
          <h3 className="text-xl font-black">Kajian Aktif</h3>
          <p className="mt-2 text-sm font-semibold text-mosque-900/70">Informasi kajian rutin, jadwal pemateri, dan kegiatan dakwah.</p>
          <ButtonLink href="/kajian" variant="outline" className="mt-5 shadow-none">Lihat Kajian</ButtonLink>
        </Card>
        <Card>
          <Moon className="mb-4 text-mosque-700" />
          <h3 className="text-xl font-black">Jadwal Puasa</h3>
          <p className="mt-2 text-sm font-semibold text-mosque-900/70">Imsak {firstFastingDay?.imsak || '-'} dan buka {firstFastingDay?.maghrib || '-'} untuk jadwal Ramadhan.</p>
          <ButtonLink href="/jadwal-puasa" variant="outline" className="mt-5 shadow-none">Lihat Puasa</ButtonLink>
        </Card>
        <Card>
          <BookHeart className="mb-4 text-mosque-700" />
          <h3 className="text-xl font-black">Doa Harian</h3>
          <p className="mt-2 text-sm font-semibold text-mosque-900/70">Doa dan dzikir dengan Arab, latin, arti, serta sumber rujukan.</p>
          <ButtonLink href="/doa" variant="outline" className="mt-5 shadow-none">Buka Doa</ButtonLink>
        </Card>
        <Card>
          <Search className="mb-4 text-mosque-700" />
          <h3 className="text-xl font-black">Cari Ayat & Doa</h3>
          <p className="mt-2 text-sm font-semibold text-mosque-900/70">Cari ayat, tafsir, dan doa dengan bahasa natural.</p>
          <ButtonLink href="/cari" variant="outline" className="mt-5 shadow-none">Mulai Cari</ButtonLink>
        </Card>
        <Card>
          <HandCoins className="mb-4 text-mosque-700" />
          <h3 className="text-xl font-black">Donasi Masjid</h3>
          <p className="mt-2 text-sm font-semibold text-mosque-900/70">Infaq operasional, pembangunan, santunan, dan program sosial.</p>
          <ButtonLink href="/donasi" variant="outline" className="mt-5 shadow-none">Buka Donasi</ButtonLink>
        </Card>
        <Card>
          <WalletCards className="mb-4 text-mosque-700" />
          <h3 className="text-xl font-black">Laporan Keuangan</h3>
          <p className="mt-2 text-sm font-semibold text-mosque-900/70">Pemasukan dan pengeluaran masjid ditampilkan transparan.</p>
          <ButtonLink href="/laporan-keuangan" variant="outline" className="mt-5 shadow-none">Lihat Laporan</ButtonLink>
        </Card>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-5 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-3xl font-black">Kajian & Kegiatan</h2>
            <ButtonLink href="/kajian" variant="outline" className="hidden shadow-none sm:inline-flex">Semua</ButtonLink>
          </div>
          <div className="grid gap-4">
            {events.slice(0, 3).map((event) => (
              <Card key={event.slug} className="shadow-[4px_4px_0_#052e16]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-700">{event.category}</span>
                    <h3 className="mt-3 text-xl font-black">{event.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-mosque-900/70">{event.speaker} • {event.date} • {event.time}</p>
                  </div>
                  <ButtonLink href={`/kajian/${event.slug}`} variant="secondary" className="shadow-none">Detail</ButtonLink>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-center gap-2">
            <Megaphone />
            <h2 className="text-3xl font-black">Pengumuman</h2>
          </div>
          <div className="grid gap-4">
            {announcements.map((item) => (
              <Card key={item.slug} className="bg-gold shadow-[4px_4px_0_#052e16]">
                <p className="text-xs font-black uppercase">{item.date}</p>
                <h3 className="mt-2 text-xl font-black">{item.title}</h3>
                <p className="mt-2 text-sm font-semibold">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-10">
        <Card className="bg-mosque-900 text-white">
          <div className="grid gap-6 md:grid-cols-3 md:items-center">
            <div className="md:col-span-2">
              <p className="text-sm font-black uppercase text-gold">Transparansi Bulan Ini</p>
              <h2 className="mt-2 text-3xl font-black">Pemasukan {formatRupiah(income)} • Pengeluaran {formatRupiah(expense)}</h2>
              <p className="mt-3 text-sm font-semibold text-mosque-100">Laporan keuangan masjid diperbarui secara berkala oleh pengurus.</p>
            </div>
            <ButtonLink href="/laporan-keuangan" variant="secondary">Lihat Laporan</ButtonLink>
          </div>
        </Card>
      </section>
    </div>
  )
}
