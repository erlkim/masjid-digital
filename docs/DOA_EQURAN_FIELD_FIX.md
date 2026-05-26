# Fix Mapping Field EQuran Doa API

Patch ini menyesuaikan mapping field resmi dari response EQuran Doa API:

- `nama` -> `title`
- `ar` -> `arabic`
- `tr` -> `latin`
- `idn` -> `translation`
- `tentang` -> `source`
- `grup` -> `group`
- `tag` -> `tags`

Sebelumnya halaman doa kosong teks Arab karena kode membaca field `arabic`, sedangkan API mengirim field `ar`.
