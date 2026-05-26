import { NextResponse } from 'next/server'

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json({ ok: true, data }, init)
}

export function fail(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ ok: false, message, details }, { status })
}

export function readJsonSafe<T>(value: unknown): T | null {
  if (!value || typeof value !== 'object') return null
  return value as T
}
