# Quran Reader

Patch ini menambahkan pembaca Al-Qur'an lengkap:

- `/kitab/quran` — daftar 114 surat.
- `/kitab/quran/[number]` — detail surat dengan semua ayat.
- `/api/quran/surahs` — API internal daftar surat.
- `/api/quran/surah/[number]` — API internal detail surat.

Data ayat diambil dari EQuran API v2:

- `GET https://equran.id/api/v2/surat`
- `GET https://equran.id/api/v2/surat/{nomor}`

Jika API sedang tidak bisa diakses, halaman tetap menampilkan fallback daftar 114 surat. Fallback ayat hanya tersedia untuk Al-Fatihah agar aplikasi tetap buildable dan tidak kosong total.

Setelah deploy Vercel, cek:

```txt
/kitab
/kitab/quran
/kitab/quran/1
/kitab/quran/36
/api/quran/surahs
/api/quran/surah/1
```
