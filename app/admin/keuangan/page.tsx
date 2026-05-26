import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminKeuanganPage() {
  return (
    <AdminCrudPanel
      title="Kelola Laporan Keuangan"
      description="Input pemasukan dan pengeluaran masjid. Data akan tampil di halaman laporan keuangan."
      endpoint="/api/finance"
      listFields={['type', 'title', 'amount', 'transaction_date', 'description']}
      fields={[
        { name: 'type', label: 'Jenis', type: 'select', options: ['Pemasukan', 'Pengeluaran'], required: true },
        { name: 'title', label: 'Judul Transaksi', required: true },
        { name: 'amount', label: 'Nominal', type: 'number', required: true },
        { name: 'description', label: 'Deskripsi', type: 'textarea' },
        { name: 'transaction_date', label: 'Tanggal Transaksi', type: 'date' },
        { name: 'proof_url', label: 'Bukti Transaksi / Upload', type: 'image' },
      ]}
    />
  )
}
