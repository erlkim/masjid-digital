import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminKitabPage() {
  return (
    <AdminCrudPanel
      title="Kelola Kitab Islam"
      description="Tambah referensi kitab, kategori, penulis, link baca, dan file PDF yang dipakai jamaah."
      endpoint="/api/islamic-books"
      listFields={['title', 'author', 'category', 'language', 'level', 'status']}
      fields={[
        { name: 'title', label: 'Judul Kitab', required: true },
        { name: 'slug', label: 'Slug URL', required: true },
        { name: 'author', label: 'Penulis / Penyusun' },
        {
          name: 'category',
          label: 'Kategori',
          type: 'select-custom',
          options: ['Al-Qur’an', 'Tafsir', 'Hadis', 'Fiqih', 'Aqidah', 'Akhlak & Adab', 'Sirah & Maulid', 'Doa & Dzikir', 'Kitab Kuning', 'Bahasa Arab'],
          defaultValue: 'Kitab',
        },
        { name: 'description', label: 'Deskripsi Singkat', type: 'textarea' },
        { name: 'summary_id', label: 'Ringkasan Bahasa Indonesia', type: 'textarea' },
        { name: 'source_label', label: 'Label Sumber', defaultValue: 'Waqfeya / Archive.org' },
        { name: 'license_note', label: 'Catatan Lisensi/Sumber', type: 'textarea' },
        { name: 'teacher_note', label: 'Catatan Pengajar', type: 'textarea' },
        { name: 'language', label: 'Bahasa', type: 'select-custom', options: ['Arab', 'Arab / Terjemah', 'Arab / Jawa', 'Indonesia', 'Arab / Indonesia'], defaultValue: 'Arab / Terjemah' },
        { name: 'level', label: 'Level Jamaah', type: 'select-custom', options: ['Pemula', 'Menengah', 'Lanjutan', 'Semua Jamaah'], defaultValue: 'Semua Jamaah' },
        { name: 'cover_url', label: 'Cover Kitab / Upload', type: 'image' },
        { name: 'file_url', label: 'URL File PDF / Upload', type: 'url' },
        { name: 'external_url', label: 'Link Baca Resmi', type: 'url' },
        { name: 'position', label: 'Urutan', type: 'number', defaultValue: '1' },
        { name: 'status', label: 'Status', type: 'select', options: ['published', 'draft'], defaultValue: 'published' },
      ]}
    />
  )
}
