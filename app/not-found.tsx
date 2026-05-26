import { Home, MapPin } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function NotFound() {
  return (
    <div className="bg-mosque-50 px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Card className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border-2 border-mosque-900 bg-gold shadow-[4px_4px_0_#052e16]">
            <MapPin className="h-8 w-8" />
          </div>
          <p className="mt-6 text-sm font-black uppercase tracking-wide text-mosque-700">404</p>
          <h1 className="mt-2 text-4xl font-black text-mosque-900">Halaman tidak ditemukan</h1>
          <p className="mx-auto mt-4 max-w-xl font-semibold text-mosque-900/70">
            Halaman yang dicari belum tersedia di website Masjid Nurussuhudin Kab. Blitar.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/" variant="primary">
              <Home className="mr-2 h-4 w-4" />
              Kembali ke Beranda
            </ButtonLink>
          </div>
        </Card>
      </div>
    </div>
  )
}
