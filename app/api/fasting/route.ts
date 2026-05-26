import { NextResponse } from 'next/server'
import { fastingMeta, ramadhanSchedule, sunnahFasts } from '@/data/fasting'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'
import { assertAdminToken } from '@/lib/api-auth'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

type EquranItem = {
  tanggal?: number | string
  imsak?: string
  subuh?: string
  dzuhur?: string
  ashar?: string
  maghrib?: string
  isya?: string
  [key: string]: unknown
}

type EquranResponse = {
  code?: number
  message?: string
  data?: {
    provinsi?: string
    kabkota?: string
    hijriah?: string
    masehi?: string
    imsakiyah?: EquranItem[]
    [key: string]: unknown
  }
}

function fastingDefaults() {
  return {
    province: process.env.FASTING_DEFAULT_PROVINCE || 'Jawa Timur',
    city: process.env.FASTING_DEFAULT_CITY || 'Kab. Blitar',
  }
}

function fallbackResponse(message = 'Jadwal imsakiyah wilayah Kab. Blitar ditampilkan.') {
  return NextResponse.json({
    ok: true,
    source: 'local',
    message,
    meta: {
      ...fastingMeta,
      province: fastingDefaults().province,
      city: fastingDefaults().city,
    },
    data: ramadhanSchedule,
    sunnah: sunnahFasts,
  })
}

async function supabaseFasting() {
  if (!canUseSupabaseAdmin()) return null

  const defaults = fastingDefaults()
  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('fasting_schedules')
    .select('*')
    .eq('type', 'ramadhan')
    .eq('province', defaults.province)
    .eq('city', defaults.city)
    .order('ramadhan_day', { ascending: true })

  if (error || !data?.length) return null

  return NextResponse.json({
    ok: true,
    source: 'database',
    meta: {
      provider: 'Imsakiyah Kab. Blitar',
      province: data[0]?.province || fastingMeta.province,
      city: data[0]?.city || fastingMeta.city,
      hijriYear: data[0]?.hijri_year || fastingMeta.hijriYear,
      gregorianYear: data[0]?.gregorian_year || fastingMeta.gregorianYear,
    },
    data: data.map((item) => ({
      id: item.id,
      day: item.ramadhan_day,
      ramadhan_day: item.ramadhan_day,
      hijriDate: item.hijri_date,
      gregorianDate: item.gregorian_date,
      gregorian_date: item.gregorian_date,
      imsak: item.imsak,
      subuh: item.subuh,
      dzuhur: item.dzuhur,
      ashar: item.ashar,
      maghrib: item.maghrib,
      isya: item.isya,
      source: item.source,
    })),
    sunnah: sunnahFasts,
  })
}

async function equranFasting(request: Request) {
  const { searchParams } = new URL(request.url)
  const defaults = fastingDefaults()
  const provinsi = searchParams.get('provinsi') || defaults.province
  const kabkota = searchParams.get('kabkota') || defaults.city

  try {
    const response = await fetch('https://equran.id/api/v2/imsakiyah', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provinsi, kabkota }),
      next: { revalidate: 86400 },
    })

    if (!response.ok) return fallbackResponse(`EQuran error ${response.status}. Data fallback ditampilkan.`)

    const result = (await response.json()) as EquranResponse
    const imsakiyah = result.data?.imsakiyah

    if (!Array.isArray(imsakiyah) || imsakiyah.length === 0) {
      return fallbackResponse(result.message || 'Data imsakiyah EQuran kosong. Data fallback ditampilkan.')
    }

    return NextResponse.json({
      ok: true,
      source: 'imsakiyah',
      meta: {
        provider: 'Imsakiyah Kab. Blitar',
        province: result.data?.provinsi || provinsi,
        city: result.data?.kabkota || kabkota,
        hijriYear: result.data?.hijriah || fastingMeta.hijriYear,
        gregorianYear: result.data?.masehi || fastingMeta.gregorianYear,
      },
      data: imsakiyah,
      sunnah: sunnahFasts,
    })
  } catch {
    return fallbackResponse('Gagal menghubungi EQuran. Data fallback ditampilkan.')
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const provider = searchParams.get('provider') || process.env.FASTING_API_PROVIDER || 'equran'

  if (provider === 'equran') return equranFasting(request)

  if (provider === 'supabase' || provider === 'manual') {
    const response = await supabaseFasting()
    if (response) return response
  }

  return fallbackResponse()
}


export async function POST(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const body = await request.json().catch(() => null)
  if (!body) return errorResponse('Body tidak valid.', 400)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('fasting_schedules')
    .insert({
      type: body.type || 'ramadhan',
      hijri_year: body.hijri_year || body.hijriYear,
      gregorian_year: body.gregorian_year || body.gregorianYear,
      province: body.province || process.env.FASTING_DEFAULT_PROVINCE || 'Jawa Timur',
      city: body.city || process.env.FASTING_DEFAULT_CITY || 'Kab. Blitar',
      ramadhan_day: Number(body.ramadhan_day || body.day || 0),
      hijri_date: body.hijri_date || body.hijriDate,
      gregorian_date: body.gregorian_date || body.gregorianDate,
      imsak: body.imsak,
      subuh: body.subuh,
      dzuhur: body.dzuhur,
      ashar: body.ashar,
      maghrib: body.maghrib,
      isya: body.isya,
      source: body.source || 'manual',
      is_manual_override: true,
    })
    .select()
    .single()

  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', data })
}

export async function PATCH(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const body = await request.json().catch(() => null)
  if (!body?.id) return errorResponse('Body harus memiliki id.', 400)

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('fasting_schedules')
    .update({ ...body, updated_at: new Date().toISOString() })
    .eq('id', body.id)
    .select()
    .single()

  if (error) return errorResponse(error.message)
  return NextResponse.json({ ok: true, source: 'supabase', data })
}

export async function DELETE(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) return errorResponse('Query id wajib diisi.', 400)

  const supabase = createSupabaseAdmin()
  const { error } = await supabase.from('fasting_schedules').delete().eq('id', id)
  if (error) return errorResponse(error.message)

  return NextResponse.json({ ok: true, source: 'supabase', id })
}
