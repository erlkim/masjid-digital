@echo off
REM Jalankan dari root project di Windows CMD
npm config set registry https://registry.npmjs.org/
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next
if exist package-lock.json del /f /q package-lock.json
npm cache verify
npm install
npm run build
