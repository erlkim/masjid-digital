import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminPengumumanPage() {
  return (
    <AdminCrudPanel
      title="Kelola Pengumuman"
      description="Tambah dan hapus pengumuman resmi DKM yang tampil di website publik."
      endpoint="/api/announcements"
      listFields={['title', 'slug', 'published_date', 'status', 'description']}
      fields={[
        { name: 'title', label: 'Judul Pengumuman', required: true },
        { name: 'slug', label: 'Slug URL', required: true, placeholder: 'pengumuman-jumat' },
        { name: 'description', label: 'Isi Pengumuman', type: 'textarea', required: true },
        { name: 'published_date', label: 'Tanggal Publish', defaultValue: '26 Mei 2026' },
        { name: 'status', label: 'Status', type: 'select', options: ['published', 'draft'], defaultValue: 'published' },
      ]}
    />
  )
}
