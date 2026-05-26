import { Card } from '@/components/ui/card'
import { financeSummary, getFinanceReports } from '@/lib/public-data'
import { formatRupiah } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function LaporanKeuanganPage() {
  const financeReports = await getFinanceReports()
  const { income, expense, balance } = financeSummary(financeReports)

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Transparansi</p>
      <h1 className="mt-2 text-4xl font-black">Laporan Keuangan</h1>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href="/api/finance/export?format=csv" className="rounded-2xl border-2 border-mosque-900 bg-gold px-5 py-3 text-sm font-black shadow-brutal">Export CSV</a>
        <a href="/api/finance/export?format=pdf" target="_blank" className="rounded-2xl border-2 border-mosque-900 bg-white px-5 py-3 text-sm font-black shadow-brutal">Cetak / PDF</a>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card className="bg-white"><p className="font-black text-mosque-700">Pemasukan</p><p className="mt-2 text-3xl font-black">{formatRupiah(income)}</p></Card>
        <Card className="bg-white"><p className="font-black text-mosque-700">Pengeluaran</p><p className="mt-2 text-3xl font-black">{formatRupiah(expense)}</p></Card>
        <Card className="bg-gold"><p className="font-black text-mosque-700">Saldo</p><p className="mt-2 text-3xl font-black">{formatRupiah(balance)}</p></Card>
      </div>
      <Card className="mt-8 overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-mosque-900 text-white">
              <tr>
                <th className="p-4">Tanggal</th>
                <th className="p-4">Jenis</th>
                <th className="p-4">Keterangan</th>
                <th className="p-4 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody>
              {financeReports.map((item) => (
                <tr key={`${item.id || item.date}-${item.title}`} className="border-t-2 border-mosque-900 bg-white font-bold">
                  <td className="p-4">{item.date || '-'}</td>
                  <td className="p-4">{item.type}</td>
                  <td className="p-4">{item.title}</td>
                  <td className="p-4 text-right">{formatRupiah(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  )
}
