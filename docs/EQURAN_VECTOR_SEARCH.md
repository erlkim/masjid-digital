# Pencarian Cerdas EQuran Vector

Fitur ini menambahkan halaman:

- `/cari`
- `/api/search/vector`

API internal akan meneruskan pencarian ke EQuran Vector API:

```txt
POST https://equran.id/api/vector
```

Format request internal:

```json
{
  "query": "ayat tentang sabar",
  "limit": 10,
  "types": ["ayat", "tafsir", "doa"],
  "minScore": 0.35
}
```

API internal akan mengirim format dokumentasi EQuran:

```json
{
  "cari": "ayat tentang sabar",
  "batas": 10,
  "tipe": ["ayat", "tafsir", "doa"],
  "skorMin": 0.35
}
```

Supabase tidak perlu diubah untuk fitur ini.
