param(
  [string]$BaseUrl = "http://localhost:3000"
)

Write-Host "Checking $BaseUrl/api/location"
$location = Invoke-RestMethod "$BaseUrl/api/location"
$location | ConvertTo-Json -Depth 10
if ($location.fasting.city -ne "Kab. Blitar") {
  throw "FASTING_DEFAULT_CITY belum Kab. Blitar"
}

Write-Host "Checking $BaseUrl/api/fasting"
$fasting = Invoke-RestMethod "$BaseUrl/api/fasting"
@{
  source = $fasting.source
  province = $fasting.province
  city = $fasting.city
} | ConvertTo-Json
if ($fasting.city -ne "Kab. Blitar") {
  throw "API fasting belum Kab. Blitar"
}

Write-Host "Blitar verification OK"
