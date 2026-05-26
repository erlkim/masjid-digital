# Patch Doa Arab Fix

Patch ini memperbaiki kasus ketika API doa mengembalikan `translation` tetapi field `arabic` dan `latin` kosong.

Perubahan utama:

- `lib/doa.ts` sekarang memperkaya data API dengan fallback Arab lokal untuk doa umum.
- Item doa tanpa teks Arab tidak ditampilkan sebagai bacaan utama.
- Detail `/api/doa/[id]` tetap aman: jika detail API kosong, sistem mencari dari daftar API, lalu fallback lokal.
- Halaman `/doa` dan `/doa/[id]` tetap bisa dibaca dengan Arab, latin, dan arti untuk doa yang dikenali.

Catatan:

- EQuran Doa API tetap dipakai sebagai sumber daftar/kategori.
- Untuk keamanan isi, fallback Arab lokal hanya berisi doa umum yang masyhur dan doa Al-Qur'an.
- Jika ingin menambah semua doa khusus, tambahkan ke `data/doa.ts` atau ke `LOCAL_ARABIC_PATCHES` di `lib/doa.ts`.
