import { NextResponse } from 'next/server'
import { getDoaDetail } from '@/lib/doa'

export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await getDoaDetail(id)

  return NextResponse.json(data, { status: data.ok ? 200 : 404 })
}
