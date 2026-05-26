import { Mail, MapPin, Phone } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getMosqueProfile } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function KontakPage() {
  const mosque = await getMosqueProfile()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Hubungi Kami</p>
      <h1 className="mt-2 text-4xl font-black">Kontak & Lokasi</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-[.9fr_1.1fr]">
        <Card>
          <div className="space-y-5">
            <div className="flex gap-3"><MapPin className="shrink-0 text-mosque-700" /><p className="font-bold">{mosque.address}</p></div>
            <div className="flex gap-3"><Phone className="shrink-0 text-mosque-700" /><p className="font-bold">{mosque.phone}</p></div>
            <div className="flex gap-3"><Mail className="shrink-0 text-mosque-700" /><p className="font-bold">{mosque.email}</p></div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`https://wa.me/${mosque.whatsapp}`} variant="primary">WhatsApp Pengurus</ButtonLink>
            <ButtonLink href={mosque.mapUrl} variant="secondary">Buka Maps</ButtonLink>
          </div>
        </Card>
        <Card className="min-h-[320px] bg-gold">
          <div className="grid h-full place-items-center rounded-2xl border-2 border-dashed border-mosque-900 bg-white p-6 text-center">
            <div>
              <MapPin className="mx-auto h-16 w-16" />
              <h2 className="mt-3 text-2xl font-black">Google Maps</h2>
              <p className="mt-2 max-w-sm font-semibold text-mosque-900/70">Buka lokasi masjid melalui tombol Maps. Embed iframe bisa ditambahkan dari data profil.</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
