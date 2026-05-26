import { Card } from '@/components/ui/card'
import { getGalleryImages } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function GaleriPage() {
  const gallery = await getGalleryImages()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Dokumentasi</p>
      <h1 className="mt-2 text-4xl font-black">Galeri Kegiatan</h1>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {gallery.map((item, index) => (
          <Card key={item.id || item.title || index} className="aspect-square bg-white p-4">
            {item.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image_url} alt={item.alt_text || item.title} className="h-full w-full rounded-2xl border-2 border-mosque-900 object-cover" />
            ) : (
              <div className="grid h-full place-items-center rounded-2xl border-2 border-dashed border-mosque-900 bg-mosque-50 text-center">
                <div>
                  <p className="text-5xl font-black text-mosque-700">{String(index + 1).padStart(2, '0')}</p>
                  <p className="mt-2 px-3 text-sm font-black">{item.title}</p>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </section>
  )
}
