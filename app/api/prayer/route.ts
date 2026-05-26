import { NextResponse } from 'next/server'
import { mosque, prayerTimes } from '@/data/site'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

type AladhanResponse = {
  code?: number
  status?: string
  data?: {
    timings?: Record<string, string>
    date?: {
      readable?: string
      hijri?: { date?: string; month?: { en?: string }; year?: string }
    }
  }
}

type ManualTimes = Record<string, string>

function prayerDefaults() {
  return {
    province: process.env.PRAYER_DEFAULT_PROVINCE || 'Jawa Timur',
    city: process.env.PRAYER_DEFAULT_CITY || 'Kab. Blitar',
    latitude: process.env.PRAYER_DEFAULT_LATITUDE || '-8.2327',
    longitude: process.env.PRAYER_DEFAULT_LONGITUDE || '112.1621',
  }
}

function fallbackResponse(message = 'Menggunakan jadwal sholat fallback khusus Kab. Blitar.') {
  const defaults = prayerDefaults()

  return NextResponse.json({
    ok: true,
    source: 'fallback-local',
    message,
    location: defaults.city || mosque.city,
    province: defaults.province,
    data: prayerTimes,
  })
}

function mapManualTimes(times: ManualTimes) {
  return [
    { name: 'Imsak', time: times.imsak || times.Imsak },
    { name: 'Subuh', time: times.subuh || times.Subuh || times.fajr || times.Fajr },
    { name: 'Dzuhur', time: times.dzuhur || times.Dzuhur || times.dhuhr || times.Dhuhr },
    { name: 'Ashar', time: times.ashar || times.Ashar || times.asr || times.Asr },
    { name: 'Maghrib', time: times.maghrib || times.Maghrib },
    { name: 'Isya', time: times.isya || times.Isya || times.isha || times.Isha },
  ].filter((item) => Boolean(item.time))
}

async function supabasePrayer() {
  if (!canUseSupabaseAdmin()) return null

  const defaults = prayerDefaults()
  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('prayer_settings')
    .select('*')
    .eq('city', defaults.city)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error || !data?.manual_times) return null

  const mapped = mapManualTimes(data.manual_times as ManualTimes)
  if (mapped.length === 0) return null

  return NextResponse.json({
    ok: true,
    source: 'supabase-manual',
    location: data.city || defaults.city,
    province: data.province || defaults.province,
    settings: {
      provider: data.provider,
      province: data.province,
      city: data.city,
      is_manual_override: data.is_manual_override,
    },
    data: mapped,
  })
}

async function aladhanPrayer(request: Request) {
  const { searchParams } = new URL(request.url)
  const defaults = prayerDefaults()
  const latitude = searchParams.get('lat') || defaults.latitude
  const longitude = searchParams.get('lng') || defaults.longitude
  const method = searchParams.get('method') || '20'

  try {
    const url = new URL('https://api.aladhan.com/v1/timings')
    url.searchParams.set('latitude', latitude)
    url.searchParams.set('longitude', longitude)
    url.searchParams.set('method', method)

    const response = await fetch(url, { next: { revalidate: 3600 } })
    if (!response.ok) return fallbackResponse(`Aladhan error ${response.status}. Data fallback ditampilkan.`)

    const result = (await response.json()) as AladhanResponse
    const timings = result.data?.timings
    if (!timings) return fallbackResponse('Data Aladhan kosong. Data fallback ditampilkan.')

    return NextResponse.json({
      ok: true,
      source: 'aladhan',
      location: defaults.city,
      province: defaults.province,
      coordinate: { latitude, longitude },
      meta: result.data?.date,
      data: [
        { name: 'Imsak', time: timings.Imsak },
        { name: 'Subuh', time: timings.Fajr },
        { name: 'Dzuhur', time: timings.Dhuhr },
        { name: 'Ashar', time: timings.Asr },
        { name: 'Maghrib', time: timings.Maghrib },
        { name: 'Isya', time: timings.Isha },
      ].filter((item) => Boolean(item.time)),
    })
  } catch {
    return fallbackResponse('Gagal menghubungi Aladhan. Data fallback ditampilkan.')
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const provider = searchParams.get('provider') || process.env.PRAYER_API_PROVIDER || 'aladhan'

  if (provider === 'aladhan') return aladhanPrayer(request)

  if (provider === 'supabase' || provider === 'manual') {
    const response = await supabasePrayer()
    if (response) return response

    return aladhanPrayer(request)
  }

  return fallbackResponse()
}
