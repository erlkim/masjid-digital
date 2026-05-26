import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminJadwalPuasaPage() {
  return (
    <AdminCrudPanel
      title="Kelola Jadwal Puasa"
      description="Tambah jadwal imsakiyah manual. Untuk data 30 hari sekaligus tetap lebih cepat memakai supabase/seed.sql."
      endpoint="/api/fasting"
      listFields={['day', 'ramadhan_day', 'hijriDate', 'hijri_date', 'gregorianDate', 'gregorian_date', 'imsak', 'subuh', 'maghrib', 'isya']}
      fields={[
        { name: 'type', label: 'Tipe', defaultValue: 'ramadhan' },
        { name: 'hijri_year', label: 'Tahun Hijriah', defaultValue: '1447 H' },
        { name: 'gregorian_year', label: 'Tahun Masehi', defaultValue: '2026 M' },
        { name: 'province', label: 'Provinsi', defaultValue: 'Jawa Timur' },
        { name: 'city', label: 'Kota/Kabupaten', defaultValue: 'Kab. Blitar' },
        { name: 'ramadhan_day', label: 'Hari Ramadhan', type: 'number', required: true },
        { name: 'hijri_date', label: 'Tanggal Hijriah', placeholder: '1 Ramadhan 1447 H' },
        { name: 'gregorian_date', label: 'Tanggal Masehi', type: 'date' },
        { name: 'imsak', label: 'Imsak', defaultValue: '04:08' },
        { name: 'subuh', label: 'Subuh', defaultValue: '04:18' },
        { name: 'dzuhur', label: 'Dzuhur', defaultValue: '11:49' },
        { name: 'ashar', label: 'Ashar', defaultValue: '14:56' },
        { name: 'maghrib', label: 'Maghrib/Buka', defaultValue: '17:57' },
        { name: 'isya', label: 'Isya', defaultValue: '19:06' },
        { name: 'source', label: 'Sumber', defaultValue: 'manual' },
      ]}
    />
  )
}
