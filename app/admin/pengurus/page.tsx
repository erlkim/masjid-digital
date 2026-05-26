import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminPengurusPage() {
  return (
    <AdminCrudPanel
      title="Kelola Pengurus Masjid"
      description="Tambah dan perbarui daftar pengurus Masjid Nurussuhudin. Data aktif dapat ditampilkan di halaman profil masjid."
      endpoint="/api/officials"
      submitLabel="Simpan Pengurus"
      listTitle="Daftar Pengurus"
      listFields={['name', 'position', 'phone', 'email', 'sort_order', 'is_active']}
      fields={[
        { name: 'name', label: 'Nama Pengurus', required: true, placeholder: 'H. Abdul Rohman' },
        {
          name: 'position',
          label: 'Jabatan',
          type: 'select-custom',
          required: true,
          placeholder: 'Contoh: Pembina, Koordinator Remaja Masjid, atau jabatan lain',
          options: [
            'Pembina',
            'Penasehat',
            'Ketua Takmir',
            'Wakil Ketua Takmir',
            'Sekretaris',
            'Bendahara',
            'Imam Masjid',
            'Muadzin',
            'Marbot',
            'Seksi Ibadah',
            'Seksi Dakwah',
            'Seksi Pendidikan / TPQ',
            'Seksi Sosial',
            'Seksi Humas',
            'Seksi Kebersihan',
            'Seksi Pembangunan',
            'Remaja Masjid',
          ],
        },
        { name: 'phone', label: 'Nomor WhatsApp / Telepon', placeholder: '62812...' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'photo_url', label: 'Foto Pengurus / Upload', type: 'image' },
        { name: 'bio', label: 'Keterangan Singkat', type: 'textarea' },
        { name: 'sort_order', label: 'Urutan Tampil', type: 'number', defaultValue: '1' },
        { name: 'is_active', label: 'Status Tampil', type: 'select', options: ['true', 'false'], defaultValue: 'true' },
      ]}
    />
  )
}
