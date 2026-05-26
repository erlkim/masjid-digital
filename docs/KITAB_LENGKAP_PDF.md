# Kitab Islam Lengkap

Fitur `/kitab` sekarang mendukung dua mode baca:

1. **Isi per bagian** melalui tabel `islamic_book_sections`.
2. **Bacaan lengkap PDF** melalui kolom `file_url` di tabel `islamic_books`.

Untuk kitab seperti Tafsir Jalalain, Riyadhus Shalihin, Arba’in Nawawi, Bulughul Maram, Safinatun Najah, Fathul Qarib, Aqidatul Awam, Ta’lim Muta’allim, dan Mawlid Al-Barzanji, isi lengkap sebaiknya dimasukkan dari file PDF/teks sumber yang resmi atau memang boleh dibagikan.

## Cara mengisi bacaan lengkap

1. Masuk `/admin/media`.
2. Upload file PDF kitab ke Supabase Storage.
3. Copy URL file hasil upload.
4. Masuk `/admin/kitab`.
5. Edit kitab terkait.
6. Paste URL ke field `URL File PDF / Upload`.
7. Simpan.
8. Buka `/kitab/<slug>`.

Jika `file_url` terisi, halaman kitab akan menampilkan PDF reader langsung di halaman detail.

## SQL update manual

```sql
update islamic_books
set file_url = 'https://URL-PDF-KITAB.pdf'
where slug = 'tafsir-jalalain';
```

Ulangi untuk slug:

- `tafsir-jalalain`
- `riyadhus-shalihin`
- `arbain-nawawi`
- `bulughul-maram`
- `safinatun-najah`
- `fathul-qarib`
- `aqidatul-awam`
- `talim-mutaallim`
- `mawlid-al-barzanji`
