# Final Responsive Optimization

Patch ini merapikan bug kecil dan optimasi tampilan untuk mobile dan desktop.

## Perbaikan utama

- Navbar desktop dipindah ke breakpoint `xl` supaya tidak menindih di tablet/laptop kecil.
- Mobile menu diberi tinggi maksimum dan scroll internal agar semua menu tetap bisa dibuka di layar kecil.
- Bottom navigation diberi safe-area padding untuk HP yang memakai gesture navigation.
- Card dan button dibuat lebih ramah mobile dengan shadow lebih kecil di layar kecil.
- Konten Arab memakai class `arabic-reader` agar teks lebih nyaman dibaca di HP dan desktop.
- Tabel jadwal puasa memakai wrapper horizontal scroll yang lebih halus.
- Halaman jadwal sholat dibersihkan dari teks teknis.
- Halaman doa dibersihkan dari teks teknis API dan tetap menampilkan informasi yang ramah jamaah.
- Layout diberi skip-link untuk aksesibilitas keyboard.
- CSS global ditambah proteksi overflow horizontal, tap-highlight, print mode, dan responsive typography helper.

## Test

- `npm run typecheck` sukses.
- `npm run build` compile, TypeScript, dan static generation sukses.
