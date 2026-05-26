import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminJadwalPetugasPage() {
  return (
    <AdminCrudPanel
      title="Kelola Jadwal Petugas"
      description="Atur imam, khatib, muadzin, bilal, dan petugas ibadah masjid."
      endpoint="/api/duty-schedules"
      listFields={['schedule_date', 'prayer_name', 'imam', 'muadzin', 'khatib', 'status']}
      fields={[
        { name: 'title', label: 'Judul Jadwal', required: true, defaultValue: 'Petugas Sholat' },
        { name: 'schedule_date', label: 'Tanggal', type: 'date' },
        { name: 'prayer_name', label: 'Sholat / Agenda', type: 'select-custom', options: ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya', 'Jumat', 'Tarawih', 'Kajian'] },
        { name: 'imam', label: 'Imam' },
        { name: 'muadzin', label: 'Muadzin' },
        { name: 'khatib', label: 'Khatib Jumat' },
        { name: 'bilal', label: 'Bilal' },
        { name: 'location', label: 'Lokasi', defaultValue: 'Ruang Utama Masjid' },
        { name: 'notes', label: 'Catatan', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'], defaultValue: 'active' },
      ]}
    />
  )
}
