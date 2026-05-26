import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json({
    ok: true,
    mosque: {
      name: process.env.NEXT_PUBLIC_MOSQUE_NAME || 'Masjid Nurussuhudin',
      city: process.env.NEXT_PUBLIC_MOSQUE_CITY || 'Gunung Gede Sumber Bendo, Kab. Blitar',
    },
    prayer: {
      provider: process.env.PRAYER_API_PROVIDER || 'aladhan',
      province: process.env.PRAYER_DEFAULT_PROVINCE || 'Jawa Timur',
      city: process.env.PRAYER_DEFAULT_CITY || 'Kab. Blitar',
      latitude: process.env.PRAYER_DEFAULT_LATITUDE || '-8.2327',
      longitude: process.env.PRAYER_DEFAULT_LONGITUDE || '112.1621',
    },
    fasting: {
      provider: process.env.FASTING_API_PROVIDER || 'equran',
      province: process.env.FASTING_DEFAULT_PROVINCE || 'Jawa Timur',
      city: process.env.FASTING_DEFAULT_CITY || 'Kab. Blitar',
    },
  })
}
