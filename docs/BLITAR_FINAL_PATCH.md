# Final Patch Kab. Blitar

Patch ini mengunci project ke identitas dan lokasi Masjid Nurussuhudin, Gunung Gede Sumber Bendo, Kab. Blitar, Jawa Timur.

## Yang dipastikan

- `lib/public-data.ts` tetap mengekspor semua fungsi publik yang dipakai halaman.
- `/api/fasting` default ke `Jawa Timur` dan `Kab. Blitar`.
- `/api/prayer` default ke koordinat Kab. Blitar.
- `/api/location` ditambahkan untuk cek env lokasi tanpa membuka secret.
- SEO, OpenGraph, sitemap, robots, manifest/PWA ringan ditambahkan.
- Halaman error, loading, dan 404 ditambahkan.
- Security headers dasar ditambahkan di `next.config.mjs`.

## Env lokasi final

```env
PRAYER_API_PROVIDER=aladhan
PRAYER_DEFAULT_PROVINCE=Jawa Timur
PRAYER_DEFAULT_CITY=Kab. Blitar
PRAYER_DEFAULT_LATITUDE=-8.2327
PRAYER_DEFAULT_LONGITUDE=112.1621

FASTING_API_PROVIDER=equran
FASTING_DEFAULT_PROVINCE=Jawa Timur
FASTING_DEFAULT_CITY=Kab. Blitar
```

## Cek cepat

```bash
npm run typecheck
npm run build
npm run dev
```

Buka:

```txt
http://localhost:3000/api/location
http://localhost:3000/api/prayer
http://localhost:3000/api/fasting
http://localhost:3000/jadwal-sholat
http://localhost:3000/jadwal-puasa
```

## Supabase

Jalankan di SQL Editor:

```txt
supabase/schema.sql
supabase/seed-blitar.sql
```

`seed-blitar.sql` membersihkan data lama yang masih DKI/Jakarta dan mengisi fallback manual Blitar.
