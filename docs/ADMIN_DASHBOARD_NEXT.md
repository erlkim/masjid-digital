# Patch Admin Dashboard Next

Patch ini menambahkan peningkatan panel admin:

- Dashboard admin membaca ringkasan langsung dari API internal.
- Status source data terlihat: `supabase`, `fallback-local`, atau `loading`.
- Admin guard memvalidasi token ke `/api/admin/verify` sebelum membuka halaman admin.
- CRUD panel punya mode edit, hapus, search, refresh, success/error alert, dan auto slug dari judul.
- `/api/mosque` mendukung `PATCH` untuk edit profil.
- `/api/gallery` mendukung `PATCH` untuk edit gambar galeri.

## Alur Admin

1. Buka `/admin/login`.
2. Masukkan token yang sama dengan `ADMIN_API_TOKEN`.
3. Setelah valid, masuk ke `/admin`.
4. Buka modul dan kelola data.

## Env wajib

```env
ADMIN_API_TOKEN=token_random_panjang
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=isi_anon_key
SUPABASE_SERVICE_ROLE_KEY=isi_service_role_key
PRAYER_API_PROVIDER=supabase
FASTING_API_PROVIDER=supabase
```

## Test

```bash
npm install
npm run typecheck
npm run build
npm run dev
```
