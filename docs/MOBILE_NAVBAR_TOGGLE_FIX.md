# Mobile Navbar Toggle Fix

Patch ini memperbaiki tombol menu header di tampilan mobile.

## Perubahan

- `components/layout/navbar.tsx` tetap menjadi server component untuk membaca profil masjid dari Supabase/fallback.
- Ditambahkan `components/layout/mobile-menu.tsx` sebagai client component.
- Tombol hamburger sekarang bisa membuka/menutup menu.
- Icon berubah dari `Menu` ke `X` saat menu terbuka.
- Menu otomatis tertutup saat pindah halaman.
- Menu bisa ditutup dengan tombol `Escape`.
- Menu mobile menampilkan link publik dan tombol `Admin Panel`.

## Test

```bash
npm run typecheck
npm run build
npm run dev
```

Buka di ukuran mobile:

```txt
http://localhost:3000
```

Klik tombol menu di kanan atas header.
