import { Card } from '@/components/ui/card'
import { DonationConfirmationForm } from '@/components/donation/donation-confirmation-form'

export default function KonfirmasiDonasiPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Konfirmasi Donasi</p>
      <h1 className="mt-2 text-4xl font-black">Kirim Bukti Donasi</h1>
      <p className="mt-3 font-semibold text-mosque-900/75">Isi data berikut setelah melakukan transfer atau pembayaran infaq.</p>
      <Card className="mt-8 bg-white">
        <DonationConfirmationForm />
      </Card>
    </section>
  )
}
