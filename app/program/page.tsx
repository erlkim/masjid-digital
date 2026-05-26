import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getPrograms } from '@/lib/public-data'
import { formatRupiah } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function ProgramPage() {
  const programs = await getPrograms()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Program Masjid</p>
      <h1 className="mt-2 text-4xl font-black">Program Kebaikan Masjid Nurussuhudin</h1>
      <p className="mt-3 max-w-2xl font-semibold text-mosque-900/75">Program sosial, pendidikan, pembangunan, dan layanan umat untuk warga sekitar Kab. Blitar.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {programs.map((program) => (
          <Card key={program.slug || program.id} className="bg-white">
            {program.image_url ? <img src={program.image_url} alt={program.title} className="mb-4 h-44 w-full rounded-2xl border-2 border-mosque-900 object-cover" /> : null}
            <span className="rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-800">{program.category || 'Program'}</span>
            <h2 className="mt-4 text-2xl font-black">{program.title}</h2>
            <p className="mt-2 text-sm font-semibold text-mosque-900/70">{program.description}</p>
            {program.target_amount ? (
              <div className="mt-4 rounded-2xl border-2 border-mosque-900 bg-gold p-4 font-black">
                {formatRupiah(program.collected_amount || 0)} / {formatRupiah(program.target_amount)}
              </div>
            ) : null}
            <ButtonLink href="/donasi" variant="outline" className="mt-5 shadow-none">Dukung Program</ButtonLink>
          </Card>
        ))}
      </div>
    </section>
  )
}
