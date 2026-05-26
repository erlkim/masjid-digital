import { financeSummary, getFinanceReports } from '@/lib/public-data'
import { formatRupiah } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function CetakLaporanKeuanganPage() {
  const reports = await getFinanceReports()
  const summary = financeSummary(reports)

  return (
    <main className="bg-white p-8 text-black print:p-0">
      <button className="mb-6 rounded-xl border-2 border-black px-4 py-2 font-black print:hidden">
        Gunakan Ctrl+P / Save as PDF
      </button>
      <h1 className="text-3xl font-black">Laporan Keuangan Masjid Nurussuhudin</h1>
      <p className="mt-1 font-semibold">Gunung Gede Sumber Bendo, Kab. Blitar, Jawa Timur</p>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="border-2 border-black p-4"><b>Pemasukan</b><br />{formatRupiah(summary.income)}</div>
        <div className="border-2 border-black p-4"><b>Pengeluaran</b><br />{formatRupiah(summary.expense)}</div>
        <div className="border-2 border-black p-4"><b>Saldo</b><br />{formatRupiah(summary.balance)}</div>
      </div>
      <table className="mt-6 w-full border-collapse text-sm">
        <thead>
          <tr>
            <th className="border border-black p-2 text-left">Tanggal</th>
            <th className="border border-black p-2 text-left">Jenis</th>
            <th className="border border-black p-2 text-left">Keterangan</th>
            <th className="border border-black p-2 text-right">Nominal</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((item) => (
            <tr key={`${item.id || item.date}-${item.title}`}>
              <td className="border border-black p-2">{item.date || '-'}</td>
              <td className="border border-black p-2">{item.type}</td>
              <td className="border border-black p-2">{item.title}</td>
              <td className="border border-black p-2 text-right">{formatRupiah(item.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <script dangerouslySetInnerHTML={{ __html: 'setTimeout(function(){window.print()}, 500)' }} />
    </main>
  )
}
