# Fix NPM ETIMEDOUT / Supabase Dependency

Jika `npm install` timeout atau build error `Module not found: Can't resolve '@supabase/supabase-js'`, dependency belum berhasil terinstall.

Penyebab umum: `package-lock.json` lama masih mengarah ke registry internal/proxy yang tidak bisa diakses dari komputer lokal. Solusinya gunakan registry publik NPM dan install ulang dependencies.

## Windows PowerShell

```powershell
npm config set registry https://registry.npmjs.org/
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm cache verify
npm install
npm run build
```

Atau jalankan:

```powershell
.\scripts\clean-install.ps1
```

## Windows CMD

```bat
scripts\clean-install.bat
```

## Linux / macOS

```bash
./scripts/clean-install.sh
```

## Cek dependency Supabase

```bash
npm ls @supabase/supabase-js
```

Kalau dependency sudah ada, build tidak akan error di `lib/supabase.ts`.
