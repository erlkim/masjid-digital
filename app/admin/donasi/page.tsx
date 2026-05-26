import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminDonasiPage() {
  return (
    <AdminCrudPanel
      title="Kelola Rekening Donasi"
      description="Tambah rekening, QRIS, dan kategori infaq yang tampil di halaman donasi."
      endpoint="/api/donation-accounts"
      listFields={['bank_name', 'account_number', 'account_holder', 'category', 'qris_url', 'is_active']}
      fields={[
        { name: 'bank_name', label: 'Nama Bank/Metode', required: true, defaultValue: 'Bank Syariah Indonesia' },
        { name: 'account_number', label: 'Nomor Rekening' },
        { name: 'account_holder', label: 'Atas Nama' },
        { name: 'qris_url', label: 'Gambar QRIS / Upload', type: 'image' },
        { name: 'category', label: 'Kategori', defaultValue: 'Infaq Masjid' },
        { name: 'is_active', label: 'Aktif', type: 'select', options: ['true', 'false'], defaultValue: 'true' },
      ]}
    />
  )
}
