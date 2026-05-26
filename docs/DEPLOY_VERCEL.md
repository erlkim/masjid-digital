# Deploy Web Masjid ke Vercel

## 1. Install dependency

```bash
npm install
```

Dependency Supabase sudah masuk di `package.json`:

```json
"@supabase/supabase-js": "^2.106.2"
```

Kalau masih muncul error `Module not found: Can't resolve '@supabase/supabase-js'`, jalankan:

```bash
rm -rf node_modules .next package-lock.json
npm install
npm run build
```

## 2. Setup Supabase

1. Buat project Supabase.
2. Buka `SQL Editor`.
3. Jalankan isi file `supabase/schema.sql`.
4. Jalankan isi file `supabase/seed.sql`.

## 3. Isi environment variable lokal

```bash
cp .env.example .env.local
```

Isi minimal:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=isi_anon_key
SUPABASE_SERVICE_ROLE_KEY=isi_service_role_key
ADMIN_API_TOKEN=buat_token_panjang_random
PRAYER_API_PROVIDER=supabase
FASTING_API_PROVIDER=supabase
```

## 4. Test lokal

```bash
npm run typecheck
npm run build
npm run dev
```

Cek endpoint:

```txt
http://localhost:3000/api/health
http://localhost:3000/api/mosque
http://localhost:3000/api/events
http://localhost:3000/api/fasting
```

Jika Supabase berhasil, response akan berisi:

```json
{
  "source": "supabase"
}
```

atau:

```json
{
  "source": "supabase-manual"
}
```

## 5. Deploy ke Vercel

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

Atau push ke GitHub lalu import repository di Vercel.

## 6. Isi Environment Variables di Vercel

Masuk:

```txt
Vercel Project > Settings > Environment Variables
```

Tambahkan:

```env
NEXT_PUBLIC_SITE_URL=https://domain-kamu.vercel.app
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=isi_anon_key
SUPABASE_SERVICE_ROLE_KEY=isi_service_role_key
ADMIN_API_TOKEN=buat_token_panjang_random
PRAYER_API_PROVIDER=supabase
FASTING_API_PROVIDER=supabase
FASTING_DEFAULT_PROVINCE=Jawa Timur
FASTING_DEFAULT_CITY=Kab. Blitar
```

Lalu redeploy.

## 7. Contoh test write API admin

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_API_TOKEN" \
  -d '{
    "title":"Kajian Subuh Ahad",
    "slug":"kajian-subuh-ahad",
    "description":"Kajian rutin setelah Subuh.",
    "speaker":"Ustadz Ahmad",
    "date":"Ahad",
    "time":"05:00 WIB",
    "location":"Ruang Utama Masjid",
    "category":"Kajian Rutin"
  }'
```

## 8. Troubleshooting

### Error: Module not found `@supabase/supabase-js`

```bash
npm install @supabase/supabase-js
npm run build
```

Jika deploy Vercel masih memakai cache lama:

```txt
Vercel > Deployments > Redeploy > Redeploy without cache
```

### Error Supabase table tidak ditemukan

Jalankan ulang:

```txt
supabase/schema.sql
supabase/seed.sql
```

### Endpoint admin 403

Isi `ADMIN_API_TOKEN` di `.env.local` dan Vercel.
