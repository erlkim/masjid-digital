import { NextResponse } from 'next/server'
import { verifyAdminAccess } from '@/lib/api-auth'

function readBearerToken(request: Request) {
  const authHeader = request.headers.get('authorization') || ''
  return authHeader.startsWith('Bearer ') ? authHeader.slice(7) : ''
}

export async function GET(request: Request) {
  const token = readBearerToken(request) || request.headers.get('x-admin-token') || ''
  const result = await verifyAdminAccess(token)

  if (!result.ok) {
    return NextResponse.json(result, { status: 401 })
  }

  return NextResponse.json(result)
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({} as { token?: string }))
  const token = body.token || readBearerToken(request) || request.headers.get('x-admin-token') || ''
  const result = await verifyAdminAccess(token)

  if (!result.ok) {
    return NextResponse.json(result, { status: 401 })
  }

  return NextResponse.json(result)
}
