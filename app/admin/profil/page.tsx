import { AdminCrudPanel } from '@/components/admin/admin-crud-panel'

export default function AdminProfilPage() {
  return (
    <AdminCrudPanel
      title="Kelola Profil Masjid"
      description="Update profil utama masjid. Endpoint ini melakukan upsert ke tabel mosque_profile."
      endpoint="/api/mosque"
      submitLabel="Simpan Profil"
      allowDelete={false}
      listFields={['name', 'tagline', 'address', 'city', 'phone', 'whatsapp', 'email', 'map_url']}
      fields={[
        { name: 'name', label: 'Nama Masjid', required: true, defaultValue: 'Masjid Nurussuhudin' },
        { name: 'tagline', label: 'Tagline', defaultValue: 'Pusat ibadah, dakwah, pendidikan, dan layanan umat Kab. Blitar' },
        { name: 'description', label: 'Deskripsi', type: 'textarea' },
        { name: 'address', label: 'Alamat' },
        { name: 'city', label: 'Kota' },
        { name: 'phone', label: 'Telepon' },
        { name: 'whatsapp', label: 'WhatsApp' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'map_url', label: 'Google Maps URL', type: 'url' },
        { name: 'logo_url', label: 'Logo / Upload', type: 'image' },
        { name: 'hero_image_url', label: 'Hero Image / Upload', type: 'image' },
      ]}
    />
  )
}
