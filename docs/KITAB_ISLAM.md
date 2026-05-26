# Fitur Kitab Islam

Fitur ini menambahkan halaman khusus perpustakaan kitab Islam untuk website Masjid Nurussuhudin.

## Halaman Publik

- `/kitab` — daftar kitab Islam
- `/kitab/[slug]` — detail kitab

## Admin

- `/admin/kitab` — tambah, edit, hapus kitab

## API

- `GET /api/islamic-books`
- `POST /api/islamic-books`
- `PATCH /api/islamic-books`
- `DELETE /api/islamic-books?id=...`

## Database

Jalankan ulang:

1. `supabase/schema.sql`
2. `supabase/seed-blitar.sql`

Tabel baru:

- `islamic_books`

Kolom utama:

- `title`
- `slug`
- `author`
- `category`
- `description`
- `language`
- `level`
- `cover_url`
- `file_url`
- `external_url`
- `status`
- `position`

## Catatan

Gunakan `file_url` atau `external_url` untuk menghubungkan kitab ke file PDF atau sumber baca resmi yang dimiliki/diizinkan oleh pengurus.
