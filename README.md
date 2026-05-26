# Masjid Digital Vercel

Starter **web masjid siap deploy Vercel** berbasis Next.js App Router, TypeScript, Tailwind CSS, mobile-first, API internal, jadwal puasa/imsakiyah, dan scaffold Supabase.

## Fitur yang Sudah Dipatch

- Homepage resmi masjid
- Profil masjid
- Jadwal sholat statis + API `/api/prayer`
- Jadwal puasa / imsakiyah Ramadhan + API `/api/fasting`
- Data puasa sunnah: Senin-Kamis, Ayyamul Bidh, Arafah
- Kajian dan detail kajian
- Pengumuman
- Donasi/infaq dengan rekening dan placeholder QRIS
- Laporan keuangan transparan
- Galeri kegiatan
- Artikel dakwah dan detail artikel
- Kontak dan lokasi
- Admin preview statis
- API internal lengkap untuk konten utama
- CRUD API Supabase untuk kajian, pengumuman, artikel, donasi, keuangan, galeri, kontak
- Proteksi write API memakai ADMIN_API_TOKEN
- Supabase schema SQL + RLS policies + seed data
- Sitemap dan robots.txt
- Layout mobile dengan bottom navigation
- Environment variable template produksi

## Stack

```txt
Framework      : Next.js App Router + TypeScript
Styling        : Tailwind CSS
Deploy         : Vercel
Database       : Supabase PostgreSQL
Auth Admin     : ADMIN_API_TOKEN untuk API write; bisa di-upgrade ke Supabase Auth
API Internal   : Next.js Route Handlers
API Sholat     : Supabase manual / Aladhan / fallback lokal
API Puasa      : Supabase manual / EQuran Imsakiyah / fallback lokal
```

## Jalankan Lokal

```bash
npm install
npm run dev
```

Buka:

```txt
http://localhost:3000
```

## Build Lokal

```bash
npm run build
npm run start
```

## Deploy ke Vercel

### Cara 1: GitHub + Vercel

1. Buat repository GitHub baru.
2. Push folder ini ke GitHub.
3. Buka Vercel dashboard.
4. Import repository.
5. Isi environment variable dari `.env.example`.
6. Deploy.

### Cara 2: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

## Halaman Utama

```txt
/
/profil
/jadwal-sholat
/jadwal-puasa
/kajian
/kajian/[slug]
/pengumuman
/donasi
/laporan-keuangan
/galeri
/artikel
/artikel/[slug]
/kontak
/admin
```

## API Internal

```txt
GET  /api/health
GET  /api/mosque
GET  /api/prayer
GET  /api/fasting
GET  /api/events
GET  /api/events/[slug]
POST /api/events
GET  /api/announcements
GET  /api/announcements/[slug]
POST /api/announcements
GET  /api/articles
GET  /api/articles/[slug]
POST /api/articles
GET  /api/donations
POST /api/donations
GET  /api/finance
POST /api/finance
GET  /api/gallery
POST /api/gallery
GET  /api/contact
POST /api/contact
```

Dokumentasi detail ada di:

```txt
docs/API.md
docs/DEPLOY_VERCEL.md
```

## Jadwal Puasa / Imsakiyah

Halaman:

```txt
/jadwal-puasa
```

API fallback:

```txt
/api/fasting
```

API coba EQuran:

```txt
/api/fasting?provider=equran&provinsi=Jawa%20Timur&kabkota=Kab.%20Blitar
```

Default `.env.example` memakai Supabase manual jika env Supabase sudah diisi, dan fallback lokal bila tabel masih kosong:

```env
FASTING_API_PROVIDER=supabase
FASTING_DEFAULT_PROVINCE=Jawa Timur
FASTING_DEFAULT_CITY=Kab. Blitar
```

## Supabase

Schema dan seed tersedia di:

```txt
supabase/schema.sql
supabase/seed.sql
```

Jalankan dua file tersebut di Supabase SQL Editor untuk membuat tabel, policy RLS, dan data awal:

```txt
mosque_profile
banners
prayer_settings
fasting_schedules
events
announcements
articles
gallery_albums
gallery_images
donation_accounts
donation_confirmations
finance_reports
contact_messages
settings
```

Setelah itu isi env:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_API_TOKEN=change_this_long_random_token
```

Jika muncul error `Module not found: Can't resolve '@supabase/supabase-js'`, jalankan:

```bash
npm install @supabase/supabase-js
npm run build
```

## Edit Data Statis

Data utama:

```txt
data/site.ts
```

Data jadwal puasa:

```txt
data/fasting.ts
```

Ubah:

- Nama masjid
- Alamat
- Nomor WhatsApp
- Rekening
- Jadwal sholat
- Jadwal puasa fallback
- Kajian
- Pengumuman
- Laporan keuangan
- Artikel
- Galeri

## Ganti QRIS

Simpan file QRIS resmi ke:

```txt
public/qris.png
```

Lalu ubah halaman `app/donasi/page.tsx` jika ingin menampilkan gambar QRIS langsung.

## Catatan Produksi

- Jangan 100% bergantung ke API luar untuk jadwal sholat/puasa.
- Simpan fallback manual dari admin.
- Aktifkan Supabase Auth sebelum membuka CRUD admin.
- Jangan expose `SUPABASE_SERVICE_ROLE_KEY` ke client component.
- Pastikan `NEXT_PUBLIC_SITE_URL` sesuai domain production.

## Struktur Utama

```txt
app/                Halaman dan API Next.js App Router
components/         Komponen UI dan layout
data/site.ts        Data dummy/statis utama
data/fasting.ts     Data fallback jadwal puasa
lib/                Helper dan config scaffold
supabase/schema.sql Schema database Supabase + RLS
supabase/seed.sql   Data awal Supabase
docs/               Dokumentasi API dan deploy
public/             Asset publik
```

## Troubleshooting: NPM ETIMEDOUT / @supabase/supabase-js tidak ditemukan

Jika install gagal karena timeout registry atau build error `Can't resolve '@supabase/supabase-js'`, gunakan registry publik NPM lalu install ulang:

```bash
npm config set registry https://registry.npmjs.org/
rm -rf node_modules .next package-lock.json
npm cache verify
npm install
npm run build
```

Di Windows PowerShell bisa pakai:

```powershell
.\scripts\clean-install.ps1
```

Di Windows CMD bisa pakai:

```bat
scripts\clean-install.bat
```


## Patch Khusus Kab. Blitar, Jawa Timur

Project ini sudah dipusatkan ke:

- Masjid: Masjid Nurussuhudin
- Wilayah: Gunung Gede Sumber Bendo, Kab. Blitar, Jawa Timur
- Jadwal sholat: `PRAYER_API_PROVIDER=aladhan` dengan koordinat default Kab. Blitar
- Jadwal puasa: `FASTING_API_PROVIDER=equran` dengan `FASTING_DEFAULT_PROVINCE=Jawa Timur` dan `FASTING_DEFAULT_CITY=Kab. Blitar`

Jalankan ulang seed agar data Supabase lama yang masih DKI Jakarta dibersihkan:

```sql
-- Supabase SQL Editor
-- Jalankan isi file supabase/seed-blitar.sql
```

> Catatan keamanan: file `.env` dalam ZIP patch ini disanitasi. Isi ulang key Supabase dan `ADMIN_API_TOKEN` milik kamu sendiri sebelum deploy.

## Final Patch Kab. Blitar

Project ini sudah dikunci untuk Masjid Nurussuhudin, Gunung Gede Sumber Bendo, Kab. Blitar, Jawa Timur.

Cek lokasi aktif:

```bash
curl http://localhost:3000/api/location
```

Cek jadwal puasa otomatis:

```bash
curl http://localhost:3000/api/fasting
```

Cek via script:

```bash
bash scripts/verify-blitar.sh http://localhost:3000
```

Di PowerShell:

```powershell
.\scripts\verify-blitar.ps1 -BaseUrl http://localhost:3000
```

Env lokasi final:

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

## Patch Fitur Lanjutan

Fitur tambahan:
- Kelola Banner Homepage: `/admin/banner`
- Jadwal Petugas Imam/Khatib/Muadzin: `/admin/jadwal-petugas` dan `/jadwal-petugas`
- Konfirmasi Donasi: `/donasi/konfirmasi` dan `/admin/konfirmasi-donasi`
- Export laporan keuangan CSV/PDF: `/api/finance/export?format=csv` dan `/api/finance/export?format=pdf`
- Program Masjid: `/program` dan `/admin/program`
- Mode TV Display: `/display`
- Login Admin Supabase Auth opsional melalui `/admin/login`

Setelah patch ini, jalankan ulang di Supabase SQL Editor:

```txt
supabase/schema.sql
supabase/seed-blitar.sql
```

Untuk login Supabase Auth, buat user di Supabase Authentication lalu isi `ADMIN_ALLOWED_EMAILS` sesuai email admin.
