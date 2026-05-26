# Fitur Doa & Dzikir

Fitur ini menambahkan halaman:

- `/doa` — daftar doa dan dzikir.
- `/doa/[id]` — detail doa.
- `/api/doa` — proxy API internal.
- `/api/doa/[id]` — proxy detail doa.

Sumber utama memakai EQuran Doa API:

- `GET https://equran.id/api/doa`
- `GET https://equran.id/api/doa/{id}`

Catatan lisensi/keamanan:

- Repository tidak menyimpan seluruh dataset doa pihak ketiga.
- Data utama dibaca runtime dari API EQuran.
- Halaman tetap memiliki fallback lokal kecil jika API eksternal tidak aktif.
- Tampilkan atribusi sumber pada halaman detail.

Environment opsional:

```env
DOA_API_BASE_URL=https://equran.id/api/doa
```
