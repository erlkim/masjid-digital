import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminKajianPage() {
  return (
    <AdminCrudPanel
      title="Kelola Kajian"
      description="Tambah kajian, jadwal rutin, kegiatan sosial, dan agenda masjid."
      endpoint="/api/events"
      listFields={['title', 'slug', 'speaker', 'event_date', 'event_time', 'location', 'category', 'status']}
      fields={[
        { name: 'title', label: 'Judul Kajian/Kegiatan', required: true },
        { name: 'slug', label: 'Slug URL', required: true, placeholder: 'kajian-subuh-ahad' },
        { name: 'description', label: 'Deskripsi', type: 'textarea' },
        { name: 'speaker', label: 'Pemateri/PIC' },
        { name: 'event_date', label: 'Tanggal/Jadwal', placeholder: 'Setiap Rabu / 2026-05-26' },
        { name: 'event_time', label: 'Jam', placeholder: '18:15 WIB' },
        { name: 'location', label: 'Lokasi' },
        { name: 'category', label: 'Kategori', defaultValue: 'Kajian Rutin' },
        { name: 'poster_url', label: 'Poster Kajian / Upload', type: 'image' },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'draft', 'cancelled'], defaultValue: 'active' },
      ]}
    />
  )
}
