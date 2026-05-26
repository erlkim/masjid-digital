# Patch Pengurus Masjid + Clean UI

Patch ini menambahkan modul Pengurus Masjid dan membersihkan teks teknis dari tampilan website.

## Halaman Admin Baru

- `/admin/pengurus`

Field yang tersedia:

- Nama pengurus
- Jabatan
- Nomor WhatsApp / telepon
- Email
- Foto pengurus
- Keterangan singkat
- Urutan tampil
- Status tampil

## API Baru

- `GET /api/officials`
- `POST /api/officials`
- `PATCH /api/officials`
- `DELETE /api/officials?id=...`

Method tulis tetap membutuhkan token admin.

## Tabel Supabase Baru

Jalankan ulang `supabase/schema.sql`, lalu `supabase/seed-blitar.sql`.

Tabel baru:

```sql
mosque_officials
```

## Tampilan Publik

Halaman `/profil` sekarang menampilkan struktur pengurus aktif dari Supabase. Kalau database belum berisi data, website memakai data lokal khusus Masjid Nurussuhudin.

## Clean UI

Teks teknis tentang environment, Supabase, fallback, API internal, dan token environment sudah diganti menjadi kalimat yang lebih rapi untuk pengunjung dan admin.

## Footer

Footer sudah ditambahkan copyright:

```txt
Powered by Erlkim Dev Ndeso ❤
```
