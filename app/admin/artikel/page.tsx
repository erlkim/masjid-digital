import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminArtikelPage() {
  return (
    <AdminCrudPanel
      title="Kelola Artikel"
      description="Tulis artikel dakwah, berita kegiatan, dan konten edukasi masjid."
      endpoint="/api/articles"
      listFields={['title', 'slug', 'published_date', 'status', 'excerpt']}
      fields={[
        { name: 'title', label: 'Judul Artikel', required: true },
        { name: 'slug', label: 'Slug URL', required: true },
        { name: 'excerpt', label: 'Ringkasan', type: 'textarea' },
        { name: 'content', label: 'Isi Artikel', type: 'textarea', required: true },
        { name: 'cover_url', label: 'Cover Artikel / Upload', type: 'image' },
        { name: 'published_date', label: 'Tanggal Publish', defaultValue: '26 Mei 2026' },
        { name: 'status', label: 'Status', type: 'select', options: ['published', 'draft'], defaultValue: 'published' },
      ]}
    />
  )
}
