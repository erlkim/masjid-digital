# Jalankan dari root project di Windows PowerShell
npm config set registry https://registry.npmjs.org/
if (Test-Path node_modules) { Remove-Item -Recurse -Force node_modules }
if (Test-Path .next) { Remove-Item -Recurse -Force .next }
if (Test-Path package-lock.json) { Remove-Item -Force package-lock.json }
npm cache verify
npm install
npm run build
