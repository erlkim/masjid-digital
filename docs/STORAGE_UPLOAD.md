# Supabase Storage Upload Admin

Patch ini menambahkan upload media untuk admin.

## Endpoint

```txt
POST /api/uploads
```

Header:

```txt
Authorization: Bearer ADMIN_API_TOKEN
```

Body `multipart/form-data`:

```txt
file    = file gambar
context = profil | banner | qris | kajian | galeri | artikel | keuangan
```

Response sukses:

```json
{
  "ok": true,
  "source": "supabase-storage",
  "data": {
    "publicUrl": "https://.../storage/v1/object/public/masjid-media/galeri/...webp"
  }
}
```

## Setup Supabase

Jalankan ulang:

```txt
supabase/schema.sql
```

Bagian Storage akan membuat bucket:

```txt
masjid-media
```

Bucket dibuat public supaya gambar bisa langsung dipakai di website.

## Environment

```env
SUPABASE_STORAGE_BUCKET=masjid-media
```

Kalau env ini tidak diisi, sistem otomatis memakai `masjid-media`.

## Halaman admin

```txt
/admin/media
```

Upload juga tersedia langsung di field gambar:

```txt
/admin/profil       logo_url, hero_image_url
/admin/kajian       poster_url
/admin/donasi       qris_url
/admin/keuangan     proof_url
/admin/galeri       image_url
/admin/artikel      cover_url
```

## Batas file

```txt
Maksimal: 5MB
Format: JPG, PNG, WEBP, GIF, SVG
```
