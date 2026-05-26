# API Web Masjid

Semua API berada di Next.js Route Handlers folder `app/api/*`.

## Mode data

Semua endpoint publik memakai pola ini:

1. Jika `NEXT_PUBLIC_SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` tersedia, API membaca data dari Supabase.
2. Jika Supabase belum siap atau tabel kosong, API kembali ke fallback lokal di `data/site.ts` atau `data/fasting.ts`.
3. Endpoint admin `POST`, `PATCH`, dan `DELETE` wajib memakai `ADMIN_API_TOKEN`.

Header admin:

```txt
Authorization: Bearer isi_ADMIN_API_TOKEN
```

atau:

```txt
x-admin-token: isi_ADMIN_API_TOKEN
```

## Health

```txt
GET /api/health
```

Cek status aplikasi, status env Supabase, dan tes koneksi tabel `mosque_profile`.

## Profil Masjid

```txt
GET  /api/mosque
POST /api/mosque
```

`POST` membuat atau memperbarui satu profil masjid.

Contoh body:

```json
{
  "name": "Masjid Nurussuhudin",
  "tagline": "Pusat ibadah dan layanan umat",
  "address": "Gunung Gede, Sumberbendo, Kab. Blitar, Jawa Timur, Indonesia",
  "city": "Kab. Blitar",
  "whatsapp": "6281234567890"
}
```

## Jadwal Sholat

```txt
GET /api/prayer
GET /api/prayer?provider=supabase
GET /api/prayer?provider=fallback
GET /api/prayer?provider=aladhan&lat=-6.175392&lng=106.827153
```

Default memakai `PRAYER_API_PROVIDER`. Nilai yang didukung:

```txt
supabase
fallback
aladhan
```

## Jadwal Puasa / Imsakiyah

```txt
GET /api/fasting
GET /api/fasting?provider=supabase
GET /api/fasting?provider=fallback
GET /api/fasting?provider=equran&provinsi=Jawa%20Timur&kabkota=Kab.%20Blitar
```

Default memakai `FASTING_API_PROVIDER`. Nilai yang didukung:

```txt
supabase
fallback
equran
```

## Kajian

```txt
GET    /api/events
GET    /api/events/[slug]
POST   /api/events
PATCH  /api/events
DELETE /api/events?id=uuid
```

Contoh body `POST`:

```json
{
  "title": "Kajian Subuh Ahad",
  "slug": "kajian-subuh-ahad",
  "description": "Kajian rutin setelah subuh.",
  "speaker": "Ustadz Ahmad",
  "date": "Ahad",
  "time": "05:00 WIB",
  "location": "Ruang Utama",
  "category": "Kajian Rutin",
  "status": "active"
}
```

## Pengumuman

```txt
GET    /api/announcements
GET    /api/announcements/[slug]
POST   /api/announcements
PATCH  /api/announcements
DELETE /api/announcements?id=uuid
```

## Artikel

```txt
GET    /api/articles
GET    /api/articles/[slug]
POST   /api/articles
PATCH  /api/articles
DELETE /api/articles?id=uuid
```

## Donasi

```txt
GET   /api/donations
POST  /api/donations
PATCH /api/donations
```

`GET` mengambil rekening/QRIS aktif dari Supabase atau fallback lokal.

`POST` menerima konfirmasi donasi publik ke tabel `donation_confirmations`.

Contoh body `POST`:

```json
{
  "name": "Jamaah",
  "phone": "6281234567890",
  "category": "Infaq Masjid",
  "amount": 100000,
  "paymentMethod": "Transfer Bank",
  "proofUrl": "https://example.com/bukti.jpg",
  "message": "Semoga bermanfaat"
}
```

## Keuangan

```txt
GET    /api/finance
POST   /api/finance
PATCH  /api/finance
DELETE /api/finance?id=uuid
```

`GET` mengembalikan ringkasan pemasukan, pengeluaran, saldo, dan daftar transaksi.

## Galeri

```txt
GET    /api/gallery
POST   /api/gallery
DELETE /api/gallery?id=uuid
```

## Kontak

```txt
GET  /api/contact
POST /api/contact
```

`POST` menerima pesan jamaah publik ke tabel `contact_messages`.
