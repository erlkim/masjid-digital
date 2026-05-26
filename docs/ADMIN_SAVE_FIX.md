# Admin Save Fix

Patch ini memperbaiki kasus admin berhasil klik **Simpan**, tetapi perubahan tidak terlihat di website publik.

## Penyebab utama

Pada versi sebelumnya, halaman publik masih membaca `data/site.ts` dan `data/fasting.ts`. Jadi data yang disimpan lewat admin masuk ke Supabase, tetapi halaman seperti `/kajian`, `/pengumuman`, `/artikel`, `/donasi`, `/laporan-keuangan`, `/galeri`, `/profil`, `/jadwal-sholat`, dan `/jadwal-puasa` masih menampilkan data statis.

## Perbaikan

- Halaman publik sekarang membaca Supabase lewat `lib/public-data.ts`.
- Jika Supabase belum dikonfigurasi, website tetap memakai fallback lokal.
- Semua halaman publik dibuat dynamic agar perubahan admin langsung terlihat.
- Form admin sekarang selalu mengirim token dari localStorage ke header `Authorization` dan `x-admin-token`.
- Response API admin sekarang ditampilkan lebih detail supaya error Supabase terlihat jelas.
- `supabase/seed.sql` diperbaiki agar aman dijalankan berkali-kali.

## Cek cepat

1. Login ke `/admin/login` pakai token yang sama dengan `ADMIN_API_TOKEN`.
2. Tambah kajian di `/admin/kajian` dengan status `active`.
3. Buka `/kajian` atau homepage `/`.
4. Data baru harus langsung tampil.

Untuk artikel, status harus `published` agar tampil di publik. Untuk pengumuman, status harus `published`. Untuk rekening donasi, `is_active` harus `true`.
