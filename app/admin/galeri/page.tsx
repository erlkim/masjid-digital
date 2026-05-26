import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminGaleriPage() {
  return (
    <AdminCrudPanel
      title="Kelola Galeri"
      description="Tambah gambar dokumentasi kegiatan. Upload langsung ke Supabase Storage atau tempel URL gambar."
      endpoint="/api/gallery"
      listFields={['title', 'image_url', 'alt_text', 'position']}
      fields={[
        { name: 'title', label: 'Judul Foto' },
        { name: 'image_url', label: 'Gambar / Upload', type: 'image', required: true },
        { name: 'alt_text', label: 'Alt Text' },
        { name: 'position', label: 'Urutan', type: 'number', defaultValue: '0' },
        { name: 'album_id', label: 'Album ID opsional' },
      ]}
    />
  )
}
