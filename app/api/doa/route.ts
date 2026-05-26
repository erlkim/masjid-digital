import { NextResponse } from 'next/server'
import { getDoaList } from '@/lib/doa'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const data = await getDoaList({
    q: searchParams.get('q') || undefined,
    grup: searchParams.get('grup') || undefined,
    tag: searchParams.get('tag') || undefined,
  })

  return NextResponse.json(data)
}
