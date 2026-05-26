import { Card } from '@/components/ui/card'
import { getMosqueOfficials, getMosqueProfile } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function ProfilPage() {
  const [mosque, officials] = await Promise.all([getMosqueProfile(), getMosqueOfficials()])

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm font-black uppercase text-mosque-700">Profil Masjid</p>
        <h1 className="mt-2 text-4xl font-black">{mosque.name}</h1>
        <p className="mt-3 max-w-2xl font-semibold text-mosque-900/75">{mosque.tagline}</p>
      </div>
      {mosque.hero_image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={mosque.hero_image_url} alt={mosque.name} className="mb-6 h-72 w-full rounded-3xl border-2 border-mosque-900 object-cover shadow-brutal" />
      ) : null}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-black">Sejarah Singkat</h2>
          <p className="mt-3 leading-7 text-mosque-900/75">{mosque.description || 'Masjid ini menjadi pusat ibadah, pendidikan, dakwah, dan sosial masyarakat.'}</p>
        </Card>
        <Card className="bg-gold">
          <h2 className="text-2xl font-black">Visi</h2>
          <p className="mt-3 leading-7 font-semibold">Menjadi masjid yang makmur, terbuka, tertib, dan bermanfaat untuk jamaah serta masyarakat sekitar.</p>
        </Card>
        <Card>
          <h2 className="text-2xl font-black">Misi</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 font-semibold text-mosque-900/75">
            <li>Menguatkan sholat berjamaah dan kajian ilmu.</li>
            <li>Mengelola donasi dan laporan keuangan secara transparan.</li>
            <li>Menyediakan informasi kegiatan yang mudah diakses jamaah.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="text-2xl font-black">Fasilitas</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {['Ruang Sholat', 'Tempat Wudhu', 'TPQ', 'Parkir', 'Sound System', 'Kajian Online'].map((item) => (
              <span key={item} className="rounded-full border-2 border-mosque-900 bg-mosque-50 px-3 py-1 text-sm font-black">{item}</span>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-10">
        <p className="text-sm font-black uppercase text-mosque-700">Struktur Pengurus</p>
        <h2 className="mt-2 text-3xl font-black text-mosque-900">Pengurus Masjid</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {officials.map((official) => (
            <Card key={official.id || `${official.name}-${official.position}`} className="bg-white">
              {official.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={official.photo_url} alt={official.name} className="mb-4 h-44 w-full rounded-2xl border-2 border-mosque-900 object-cover" />
              ) : (
                <div className="mb-4 grid h-44 place-items-center rounded-2xl border-2 border-mosque-900 bg-mosque-50 text-5xl font-black text-mosque-700">
                  {official.name.slice(0, 1)}
                </div>
              )}
              <p className="text-xs font-black uppercase text-mosque-700">{official.position || 'Pengurus'}</p>
              <h3 className="mt-2 text-xl font-black">{official.name}</h3>
              {official.bio ? <p className="mt-2 text-sm font-semibold text-mosque-900/70">{official.bio}</p> : null}
              {official.phone ? <p className="mt-3 text-sm font-black text-mosque-800">WA: {official.phone}</p> : null}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
