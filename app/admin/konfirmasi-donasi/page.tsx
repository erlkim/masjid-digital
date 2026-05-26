import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminKonfirmasiDonasiPage() {
  return (
    <AdminCrudPanel
      title="Kelola Konfirmasi Donasi"
      description="Verifikasi konfirmasi donasi dari jamaah."
      endpoint="/api/donation-confirmations"
      listFields={['donor_name', 'donor_phone', 'category', 'amount', 'status']}
      fields={[
        { name: 'donor_name', label: 'Nama Donatur' },
        { name: 'donor_phone', label: 'Nomor WhatsApp' },
        { name: 'category', label: 'Kategori' },
        { name: 'amount', label: 'Nominal', type: 'number' },
        { name: 'payment_method', label: 'Metode Pembayaran' },
        { name: 'proof_url', label: 'Link Bukti Transfer' },
        { name: 'message', label: 'Catatan', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: ['pending', 'diverifikasi', 'ditolak'], defaultValue: 'pending' },
      ]}
    />
  )
}
