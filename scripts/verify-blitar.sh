#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:3000}"

echo "Checking $BASE_URL/api/location"
curl -fsS "$BASE_URL/api/location" | node -e "let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>{const j=JSON.parse(d); console.log(JSON.stringify(j,null,2)); if(j.fasting.city !== 'Kab. Blitar') process.exit(1);})"

echo "Checking $BASE_URL/api/fasting"
curl -fsS "$BASE_URL/api/fasting" | node -e "let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>{const j=JSON.parse(d); console.log({source:j.source, province:j.province, city:j.city}); if(j.city !== 'Kab. Blitar') process.exit(1);})"

echo "Blitar verification OK"
