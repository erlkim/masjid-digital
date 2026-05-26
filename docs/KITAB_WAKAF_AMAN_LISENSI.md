# Kitab Wakaf Aman Lisensi

Patch ini memakai konsep aman:

- Al-Qur’an dibaca dari API EQuran.
- Kitab kuning menggunakan PDF Arab dari sumber publik/wakaf seperti Waqfeya/Archive.org.
- Website menampilkan ringkasan Bahasa Indonesia yang ditulis sebagai deskripsi umum, bukan salinan terjemahan penerbit.
- PDF terjemahan Indonesia tidak disertakan karena berpotensi memiliki hak cipta penerbit, layout, tahqiq, atau catatan kaki.

## Cara menambah kitab aman

1. Pastikan sumber PDF berasal dari sumber publik/wakaf/resmi.
2. Isi `file_url` dengan URL PDF.
3. Isi `external_url` dengan halaman sumber resmi.
4. Isi `summary_id` dengan ringkasan Bahasa Indonesia buatan sendiri.
5. Isi `license_note` dengan catatan sumber.

## Supabase

Jalankan ulang:

1. `supabase/schema.sql`
2. `supabase/seed-blitar.sql`

Jangan klik Analyze/Explain, gunakan Run.
