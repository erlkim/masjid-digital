# Patch Jabatan Pengurus Select + Manual

Patch ini membuat field **Jabatan** di `/admin/pengurus` menjadi pilihan dropdown.

Opsi bawaan:

- Pembina
- Penasehat
- Ketua Takmir
- Wakil Ketua Takmir
- Sekretaris
- Bendahara
- Imam Masjid
- Muadzin
- Marbot
- Seksi Ibadah
- Seksi Dakwah
- Seksi Pendidikan / TPQ
- Seksi Sosial
- Seksi Humas
- Seksi Kebersihan
- Seksi Pembangunan
- Remaja Masjid

Jika jabatan tidak ada, pilih **Lainnya / isi manual** lalu isi jabatan sendiri.

File yang berubah:

- `app/admin/pengurus/page.tsx`
- `components/admin/admin-crud-panel.tsx`
