# Admin Panel

Patch ini membuat tombol `Kelola` di `/admin` aktif.

## Halaman admin yang tersedia

- `/admin/profil`
- `/admin/kajian`
- `/admin/jadwal-puasa`
- `/admin/pengumuman`
- `/admin/donasi`
- `/admin/keuangan`
- `/admin/galeri`
- `/admin/artikel`

## Cara pakai

1. Pastikan `.env.local` berisi `ADMIN_API_TOKEN`.
2. Buka `http://localhost:3000/admin`.
3. Klik tombol `Kelola` pada modul.
4. Isi token yang sama dengan `ADMIN_API_TOKEN`.
5. Klik `Simpan Token`.
6. Isi form lalu klik `Simpan Data`.

Token disimpan di localStorage browser lokal. Untuk produksi besar, ganti mekanisme ini dengan Supabase Auth/Auth.js.

## Endpoint admin tambahan

- `GET /api/donation-accounts`
- `POST /api/donation-accounts`
- `PATCH /api/donation-accounts`
- `DELETE /api/donation-accounts?id=...`

Endpoint `/api/fasting` sekarang mendukung:

- `GET /api/fasting`
- `POST /api/fasting`
- `PATCH /api/fasting`
- `DELETE /api/fasting?id=...`
