import { QrCode } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { getDonationAccounts } from '@/lib/public-data'
import { CopyAccountButton } from '@/components/donation/copy-account-button'

export const dynamic = 'force-dynamic'

export default async function DonasiPage() {
  const accounts = await getDonationAccounts()
  const primary = accounts[0]

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Donasi / Infaq</p>
      <h1 className="mt-2 text-4xl font-black">Dukung Program Masjid</h1>
      <p className="mt-3 max-w-2xl font-semibold text-mosque-900/75">Salurkan infaq untuk operasional, pembangunan, sosial, pendidikan, dan program kebaikan masjid.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <ButtonLink href="/donasi/konfirmasi" variant="secondary">Konfirmasi Donasi</ButtonLink>
        <ButtonLink href="/program" variant="outline">Lihat Program</ButtonLink>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-[.9fr_1.1fr]">
        <Card className="bg-white">
          <div className="grid aspect-square place-items-center rounded-3xl border-2 border-dashed border-mosque-900 bg-mosque-50">
            {primary?.qris_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={primary.qris_url} alt="QRIS Masjid" className="h-full w-full rounded-3xl object-contain p-4" />
            ) : (
              <div className="text-center">
                <QrCode className="mx-auto h-20 w-20" />
                <p className="mt-4 text-sm font-black">Tempat QRIS Masjid</p>
                <p className="mt-1 px-8 text-xs font-semibold text-mosque-900/65">Upload gambar QRIS dari admin donasi.</p>
              </div>
            )}
          </div>
        </Card>
        <Card className="bg-gold">
          <h2 className="text-2xl font-black">Transfer Bank</h2>
          <div className="mt-5 space-y-4">
            {accounts.map((account) => (
              <div key={account.id || account.account_number || account.bank_name} className="rounded-2xl border-2 border-mosque-900 bg-white p-5">
                <p className="text-sm font-black uppercase text-mosque-700">{account.bank_name}</p>
                <p className="mt-2 text-4xl font-black tracking-tight">{account.account_number || '-'}</p>
                <p className="mt-2 font-bold">a.n. {account.account_holder || '-'}</p>
                <p className="mt-2 inline-flex rounded-full bg-mosque-100 px-3 py-1 text-xs font-black text-mosque-800">{account.category || 'Infaq Masjid'}</p>
                {account.account_number ? <CopyAccountButton value={account.account_number} /> : null}
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {['Infaq Masjid', 'Pembangunan', 'Jumat Berkah', 'Santunan Yatim'].map((item) => (
              <div key={item} className="rounded-2xl border-2 border-mosque-900 bg-white p-4 font-black">{item}</div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
