import { NextResponse } from 'next/server'
import { assertAdminToken } from '@/lib/api-auth'
import { createSupabaseAdmin } from '@/lib/supabase'
import { errorResponse, requireSupabaseAdmin } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || 'masjid-media'
const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'])

function safeSegment(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'media'
}

function extensionFromFile(file: File) {
  const fromName = file.name.split('.').pop()?.toLowerCase()
  if (fromName && /^[a-z0-9]+$/.test(fromName)) return fromName

  if (file.type === 'image/jpeg') return 'jpg'
  if (file.type === 'image/png') return 'png'
  if (file.type === 'image/webp') return 'webp'
  if (file.type === 'image/gif') return 'gif'
  if (file.type === 'image/svg+xml') return 'svg'

  return 'bin'
}

export async function POST(request: Request) {
  const denied = await assertAdminToken(request)
  if (denied) return denied

  const missing = requireSupabaseAdmin()
  if (missing) return missing

  const formData = await request.formData().catch(() => null)
  if (!formData) return errorResponse('Form upload tidak valid.', 400)

  const file = formData.get('file')
  const context = safeSegment(String(formData.get('context') || 'admin'))

  if (!(file instanceof File)) return errorResponse('File wajib diupload dengan field bernama file.', 400)
  if (!ALLOWED_TYPES.has(file.type)) return errorResponse('Format file tidak didukung. Pakai JPG, PNG, WEBP, GIF, atau SVG.', 400)
  if (file.size > MAX_FILE_SIZE) return errorResponse('Ukuran file maksimal 5MB.', 400)

  const supabase = createSupabaseAdmin()
  const ext = extensionFromFile(file)
  const filename = `${Date.now()}-${crypto.randomUUID()}.${ext}`
  const path = `${context}/${filename}`
  const bytes = await file.arrayBuffer()

  const { error } = await supabase.storage.from(BUCKET).upload(path, bytes, {
    contentType: file.type,
    cacheControl: '31536000',
    upsert: false,
  })

  if (error) {
    return errorResponse(
      `${error.message}. Pastikan bucket Supabase Storage bernama ${BUCKET} sudah dibuat atau jalankan patch schema terbaru.`,
      500,
    )
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)

  return NextResponse.json({
    ok: true,
    source: 'supabase-storage',
    bucket: BUCKET,
    path,
    data: {
      bucket: BUCKET,
      path,
      publicUrl: data.publicUrl,
      url: data.publicUrl,
      filename: file.name,
      size: file.size,
      mimeType: file.type,
    },
  })
}
