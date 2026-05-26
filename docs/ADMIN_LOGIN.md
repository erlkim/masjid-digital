# Admin Login Token

Patch ini menambahkan alur login admin sederhana berbasis `ADMIN_API_TOKEN`.

## Cara pakai lokal

1. Isi `.env.local`:

```env
ADMIN_API_TOKEN=token_random_panjang_kamu
```

2. Jalankan:

```bash
npm run dev
```

3. Buka:

```txt
http://localhost:3000/admin/login
```

4. Masukkan token yang sama dengan `ADMIN_API_TOKEN`.

Setelah login berhasil, token disimpan di `localStorage` browser. Halaman `/admin` dan semua modul admin akan redirect ke `/admin/login` jika token belum ada.

## Endpoint verifikasi

```txt
POST /api/admin/verify
```

Body:

```json
{
  "token": "ADMIN_API_TOKEN"
}
```

## Catatan keamanan

Alur ini cukup untuk starter/internal admin sederhana. Untuk produksi besar, ganti ke Supabase Auth dengan email/password dan role-based access control.
