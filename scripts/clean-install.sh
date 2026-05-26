#!/usr/bin/env bash
set -euo pipefail
npm config set registry https://registry.npmjs.org/
rm -rf node_modules .next package-lock.json
npm cache verify
npm install
npm run build
