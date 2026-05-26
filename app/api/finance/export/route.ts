import { getFinanceReports, financeSummary } from '@/lib/public-data'
import { formatRupiah } from '@/lib/utils'

export const dynamic = 'force-dynamic'

function csvEscape(value: unknown) {
  const text = String(value ?? '')
  return `"${text.replace(/"/g, '""')}"`
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const format = searchParams.get('format') || 'csv'
  const reports = await getFinanceReports()
  const summary = financeSummary(reports)

  if (format === 'html' || format === 'pdf') {
    const rows = reports
      .map((item) => `<tr><td>${item.date || '-'}</td><td>${item.type}</td><td>${item.title}</td><td>${item.description || '-'}</td><td style="text-align:right">${formatRupiah(item.amount)}</td></tr>`)
      .join('')

    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Laporan Keuangan Masjid</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#111}h1{margin:0 0 4px}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border:1px solid #222;padding:8px;text-align:left}th{background:#e7f5ee}.summary{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:18px}.card{border:1px solid #222;padding:12px}.print{margin:16px 0}@media print{.print{display:none}}</style></head><body><button class="print" onclick="window.print()">Cetak / Simpan PDF</button><h1>Laporan Keuangan Masjid Nurussuhudin</h1><p>Gunung Gede Sumber Bendo, Kab. Blitar, Jawa Timur</p><div class="summary"><div class="card"><b>Pemasukan</b><br>${formatRupiah(summary.income)}</div><div class="card"><b>Pengeluaran</b><br>${formatRupiah(summary.expense)}</div><div class="card"><b>Saldo</b><br>${formatRupiah(summary.balance)}</div></div><table><thead><tr><th>Tanggal</th><th>Jenis</th><th>Keterangan</th><th>Deskripsi</th><th>Nominal</th></tr></thead><tbody>${rows}</tbody></table><script>setTimeout(()=>window.print(),500)</script></body></html>`

    return new Response(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    })
  }

  const header = ['Tanggal', 'Jenis', 'Keterangan', 'Deskripsi', 'Nominal']
  const lines = [
    header.map(csvEscape).join(','),
    ...reports.map((item) => [item.date || '', item.type, item.title, item.description || '', item.amount].map(csvEscape).join(',')),
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="laporan-keuangan-masjid-nurussuhudin.csv"',
    },
  })
}
