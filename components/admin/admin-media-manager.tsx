'use client'

import { ChangeEvent, FormEvent, useState } from 'react'
import Link from 'next/link'
import { AdminAuthGuard, AdminLogoutButton, getStoredAdminToken } from '@/components/admin/admin-auth'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

type UploadResponse = {
  ok?: boolean
  message?: string
  data?: {
    publicUrl?: string
    url?: string
    path?: string
    filename?: string
    size?: number
    mimeType?: string
  }
}

const contexts = [
  'profil',
  'banner',
  'qris',
  'kajian',
  'galeri',
  'artikel',
  'keuangan',
]

export function AdminMediaManager() {
  const [context, setContext] = useState('galeri')
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [uploaded, setUploaded] = useState<UploadResponse['data'][]>([])

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    setFile(event.target.files?.[0] || null)
    setError('')
    setSuccess('')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!file) {
      setError('Pilih file gambar dulu.')
      return
    }

    const token = getStoredAdminToken()
    if (!token) {
      setError('Token admin tidak ditemukan. Login ulang dulu.')
      return
    }

    const body = new FormData()
    body.set('file', file)
    body.set('context', context)

    setLoading(true)
    try {
      const response = await fetch('/api/uploads', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body,
      })
      const json = (await response.json()) as UploadResponse

      if (!response.ok || json.ok === false || !json.data?.publicUrl) {
        setError(json.message || `Upload gagal dengan status ${response.status}`)
        return
      }

      setUploaded((items) => [json.data, ...items])
      setSuccess('Upload berhasil. URL bisa ditempel ke field gambar di modul admin lain.')
      setFile(null)
      const input = document.getElementById('admin-media-file') as HTMLInputElement | null
      if (input) input.value = ''
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload gagal.')
    } finally {
      setLoading(false)
    }
  }

  async function copyUrl(url?: string) {
    if (!url) return
    await navigator.clipboard.writeText(url)
    setSuccess('URL gambar berhasil disalin.')
  }

  return (
    <AdminAuthGuard>
      <section className="mx-auto max-w-5xl px-4 py-8">
        <Link href="/admin" className="font-black text-mosque-800 underline">
          ← Kembali ke Dashboard Admin
        </Link>

        <div className="mt-5 rounded-3xl border-2 border-mosque-900 bg-mosque-900 p-6 text-white shadow-brutal">
          <p className="text-sm font-black uppercase text-gold">Admin Media</p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">Upload Media Supabase Storage</h1>
          <p className="mt-3 max-w-3xl font-semibold text-mosque-100">
            Upload logo, hero image, QRIS, poster kajian, cover artikel, bukti transaksi, dan foto galeri.
          </p>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[380px_1fr]">
          <div className="space-y-5">
            <Card className="bg-gold">
              <h2 className="text-lg font-black">Sesi Admin Aktif</h2>
              <p className="mt-2 text-sm font-bold text-mosque-900/70">
                Upload memakai token admin dan SUPABASE_SERVICE_ROLE_KEY di server.
              </p>
              <div className="mt-4"><AdminLogoutButton /></div>
            </Card>

            <Card className="bg-white">
              <h2 className="text-xl font-black">Form Upload</h2>
              <form className="mt-4 space-y-4" onSubmit={submit}>
                <label className="block">
                  <span className="text-sm font-black text-mosque-900">Folder/Konteks</span>
                  <select
                    value={context}
                    onChange={(event) => setContext(event.target.value)}
                    className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
                  >
                    {contexts.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm font-black text-mosque-900">File Gambar</span>
                  <input
                    id="admin-media-file"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                    onChange={selectFile}
                    className="mt-1 w-full rounded-xl border-2 border-mosque-900 bg-white px-3 py-2 font-semibold outline-none"
                  />
                </label>

                {file ? (
                  <p className="rounded-xl bg-mosque-50 p-3 text-sm font-bold">
                    Dipilih: {file.name} · {(file.size / 1024 / 1024).toFixed(2)}MB
                  </p>
                ) : null}

                <Button className="w-full" type="submit" disabled={loading}>
                  {loading ? 'Mengupload...' : 'Upload Gambar'}
                </Button>
              </form>
            </Card>
          </div>

          <div className="space-y-5">
            {error ? <div className="rounded-2xl border-2 border-red-900 bg-red-100 p-4 font-black text-red-900">{error}</div> : null}
            {success ? <div className="rounded-2xl border-2 border-mosque-900 bg-green-100 p-4 font-black text-mosque-900">{success}</div> : null}

            <Card className="bg-white">
              <h2 className="text-xl font-black">Hasil Upload</h2>
              <p className="mt-1 text-sm font-bold text-mosque-900/60">
                Copy URL lalu tempel ke field gambar, atau pakai upload langsung di form CRUD.
              </p>

              <div className="mt-5 space-y-4">
                {uploaded.length === 0 ? (
                  <p className="rounded-2xl bg-mosque-50 p-4 font-bold text-mosque-900/70">
                    Belum ada file yang diupload di sesi browser ini.
                  </p>
                ) : uploaded.map((item) => (
                  <div key={item?.path} className="rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-4">
                    {item?.publicUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.publicUrl} alt={item.filename || 'Media'} className="h-44 w-full rounded-xl border-2 border-mosque-900 object-cover" />
                    ) : null}
                    <p className="mt-3 break-all text-sm font-bold">{item?.publicUrl}</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <Button type="button" variant="outline" onClick={() => copyUrl(item?.publicUrl)}>Copy URL</Button>
                      {item?.publicUrl ? <Link href={item.publicUrl} target="_blank" className="rounded-xl border-2 border-mosque-900 bg-gold px-4 py-2 text-sm font-black shadow-[3px_3px_0_#052e16]">Buka</Link> : null}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </AdminAuthGuard>
  )
}
