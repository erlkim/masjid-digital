import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminProgramPage() {
  return (
    <AdminCrudPanel
      title="Kelola Program Masjid"
      description="Tambah program sosial, pendidikan, pembangunan, dan layanan umat."
      endpoint="/api/programs"
      listFields={['title', 'category', 'target_amount', 'collected_amount', 'status']}
      fields={[
        { name: 'title', label: 'Nama Program', required: true },
        { name: 'slug', label: 'Slug URL', required: true },
        { name: 'description', label: 'Deskripsi', type: 'textarea' },
        { name: 'category', label: 'Kategori', type: 'select-custom', options: ['Sosial', 'Pendidikan', 'Pembangunan', 'Operasional', 'Ramadhan', 'Santunan'] },
        { name: 'image_url', label: 'Gambar Program / Upload', type: 'image' },
        { name: 'target_amount', label: 'Target Donasi', type: 'number', defaultValue: '0' },
        { name: 'collected_amount', label: 'Dana Terkumpul', type: 'number', defaultValue: '0' },
        { name: 'position', label: 'Urutan', type: 'number', defaultValue: '1' },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'], defaultValue: 'active' },
      ]}
    />
  )
}
