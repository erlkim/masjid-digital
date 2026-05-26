import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminBannerPage() {
  return (
    <AdminCrudPanel
      title="Kelola Banner Homepage"
      description="Atur banner utama, gambar, link tombol, urutan, dan status aktif."
      endpoint="/api/banners"
      listFields={['title', 'description', 'target_url', 'position', 'is_active']}
      fields={[
        { name: 'title', label: 'Judul Banner', required: true },
        { name: 'description', label: 'Deskripsi', type: 'textarea' },
        { name: 'image_url', label: 'Gambar Banner / Upload', type: 'image' },
        { name: 'target_url', label: 'Link Tujuan', defaultValue: '/' },
        { name: 'position', label: 'Urutan', type: 'number', defaultValue: '1' },
        { name: 'is_active', label: 'Aktif', type: 'select', options: ['true', 'false'], defaultValue: 'true' },
      ]}
    />
  )
}
