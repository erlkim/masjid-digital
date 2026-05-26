import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminIsiKitabPage() {
  return (
    <AdminCrudPanel
      title="Kelola Isi Kitab"
      description="Tambah bab, matan, terjemah, dan catatan kajian untuk setiap kitab Islam."
      endpoint="/api/islamic-book-sections"
      listFields={['book_slug', 'title', 'section_type', 'position', 'status']}
      fields={[
        {
          name: 'book_slug',
          label: 'Kitab',
          type: 'select',
          options: [
            'tafsir-jalalain',
            'riyadhus-shalihin',
            'arbain-nawawi',
            'bulughul-maram',
            'safinatun-najah',
            'fathul-qarib',
            'aqidatul-awam',
            'talim-mutaallim',
            'mawlid-al-barzanji',
          ],
          defaultValue: 'tafsir-jalalain',
          required: true,
        },
        { name: 'title', label: 'Judul Bab / Materi', required: true },
        { name: 'slug', label: 'Slug Materi' },
        { name: 'section_type', label: 'Jenis Materi', type: 'select-custom', options: ['Muqaddimah', 'Bab', 'Hadis', 'Fiqih', 'Aqidah', 'Akhlak', 'Maulid', 'Catatan Kajian'], defaultValue: 'Bab' },
        { name: 'arabic', label: 'Teks Arab / Matan', type: 'textarea' },
        { name: 'latin', label: 'Latin / Transliterasi', type: 'textarea' },
        { name: 'translation', label: 'Terjemah', type: 'textarea' },
        { name: 'body', label: 'Penjelasan / Isi Kajian', type: 'textarea' },
        { name: 'notes', label: 'Catatan Tambahan', type: 'textarea' },
        { name: 'position', label: 'Urutan', type: 'number', defaultValue: '1' },
        { name: 'status', label: 'Status', type: 'select', options: ['published', 'draft'], defaultValue: 'published' },
      ]}
    />
  )
}
