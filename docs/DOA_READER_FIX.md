# Doa Reader Fix

Patch ini memperbaiki halaman `/doa` dan `/doa/[id]` agar doa bisa dibuka dan dibaca.

Perbaikan:

- Detail doa tidak hanya bergantung ke endpoint `/api/doa/{id}`.
- Jika endpoint detail gagal, sistem mencari doa dari endpoint daftar `/api/doa`.
- Jika API eksternal gagal, sistem memakai fallback lokal yang lebih lengkap.
- Mapping response API dibuat lebih fleksibel untuk field `arab`, `arabic`, `doa`, `ayat`, `arti`, `artinya`, `terjemah`, dan variasi lainnya.
- Link detail doa memakai `encodeURIComponent` agar ID aman.

Endpoint:

- `/doa`
- `/doa/[id]`
- `/api/doa`
- `/api/doa/[id]`

Supabase tidak perlu diubah untuk patch ini.
