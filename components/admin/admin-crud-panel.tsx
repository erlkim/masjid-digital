'use client'

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { AdminAuthGuard, AdminLogoutButton, getStoredAdminToken } from '@/components/admin/admin-auth'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export type FieldType = 'text' | 'number' | 'date' | 'url' | 'email' | 'textarea' | 'select' | 'select-custom' | 'image'

export type AdminField = {
  name: string
  label: string
  type?: FieldType
  placeholder?: string
  required?: boolean
  options?: string[]
  defaultValue?: string
}

type ApiResponse = {
  ok?: boolean
  source?: string
  message?: string
  data?: unknown
  summary?: unknown
  meta?: unknown
  sunnah?: unknown
}

type UploadResponse = {
  ok?: boolean
  message?: string
  data?: { publicUrl?: string; url?: string; path?: string }
}

type Props = {
  title: string
  description: string
  endpoint: string
  fields: AdminField[]
  listTitle?: string
  listFields?: string[]
  submitLabel?: string
  allowDelete?: boolean
  tokenRequired?: boolean
  helper?: string
}

function normalizeRows(data: unknown): Record<string, unknown>[] {
  if (Array.isArray(data)) return data as Record<string, unknown>[]
  if (data && typeof data === 'object') return [data as Record<string, unknown>]
  return []
}

function valueToString(value: unknown) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

function makeInitialValues(fields: AdminField[]) {
  return fields.reduce<Record<string, string>>((acc, field) => {
    acc[field.name] = field.defaultValue || ''
    return acc
  }, {})
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function cleanPayload(form: Record<string, string>, fields: AdminField[]) {
  const fieldMap = new Map(fields.map((field) => [field.name, field]))
  const payload: Record<string, unknown> = {}

  Object.entries(form).forEach(([key, value]) => {
    const field = fieldMap.get(key)
    const cleanValue = typeof value === 'string' ? value.trim() : value

    if (key !== 'id' && cleanValue === '') return

    if (field?.type === 'number') {
      payload[key] = Number(cleanValue || 0)
      return
    }

    payload[key] = cleanValue
  })

  return payload
}

function authHeaders(token: string, json = true): Record<string, string> {
  const headers: Record<string, string> = json ? { 'Content-Type': 'application/json' } : {}
  if (token) {
    headers.Authorization = `Bearer ${token}`
    headers['x-admin-token'] = token
  }
  return headers
}

async function readApiResponse(response: Response): Promise<ApiResponse> {
  const text = await response.text()
  if (!text) return { ok: response.ok }

  try {
    return JSON.parse(text) as ApiResponse
  } catch {
    return {
      ok: false,
      message: `Response bukan JSON. Status ${response.status}. Potongan response: ${text.slice(0, 220)}`,
    }
  }
}

function withNoCache(url: string) {
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}_=${Date.now()}`
}

export function AdminCrudPanel({
  title,
  description,
  endpoint,
  fields,
  listTitle = 'Daftar Data',
  listFields,
  submitLabel = 'Simpan Data',
  allowDelete = true,
  tokenRequired = true,
  helper,
}: Props) {
  const initialValues = useMemo(() => makeInitialValues(fields), [fields])
  const [token, setToken] = useState('')
  const [form, setForm] = useState<Record<string, string>>(initialValues)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ApiResponse | null>(null)
  const [rows, setRows] = useState<Record<string, unknown>[]>([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [search, setSearch] = useState('')
  const [uploadingField, setUploadingField] = useState('')
  const [customSelectFields, setCustomSelectFields] = useState<Record<string, boolean>>({})

  const isEditing = Boolean(form.id)

  async function loadData() {
    setError('')
    try {
      const activeToken = token || getStoredAdminToken()
      const response = await fetch(withNoCache(endpoint), { cache: 'no-store', headers: authHeaders(activeToken, false) })
      const json = await readApiResponse(response)
      setResult(json)
      setRows(normalizeRows(json.data))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengambil data.')
    }
  }

  useEffect(() => {
    setToken(getStoredAdminToken())
    setForm(makeInitialValues(fields))
    void loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, fields])

  function updateField(name: string, value: string) {
    setForm((prev) => {
      const next = { ...prev, [name]: value }
      const hasSlug = fields.some((field) => field.name === 'slug')
      if (hasSlug && name === 'title' && !prev.slug) {
        next.slug = slugify(value)
      }
      return next
    })
  }

  function resetForm() {
    setForm(initialValues)
    setCustomSelectFields({})
    setSuccess('')
    setError('')
  }

  function editRow(row: Record<string, unknown>) {
    const next = { ...initialValues }
    const nextCustomSelectFields: Record<string, boolean> = {}

    fields.forEach((field) => {
      const value = valueToString(row[field.name])
      next[field.name] = value

      if (field.type === 'select-custom' && value && !(field.options || []).includes(value)) {
        nextCustomSelectFields[field.name] = true
      }
    })

    next.id = valueToString(row.id)
    setCustomSelectFields(nextCustomSelectFields)
    setForm(next)
    setSuccess('Mode edit aktif. Ubah data lalu klik Simpan Perubahan.')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function uploadImage(fieldName: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    const activeToken = token || getStoredAdminToken()
    if (!activeToken) {
      setError('Token admin tidak ditemukan. Login ulang dulu.')
      event.target.value = ''
      return
    }

    const body = new FormData()
    body.set('file', file)
    body.set('context', fieldName)

    setUploadingField(fieldName)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('/api/uploads', {
        method: 'POST',
        headers: authHeaders(activeToken, false),
        body,
      })
      const json = (await response.json()) as UploadResponse

      if (!response.ok || json.ok === false || !json.data?.publicUrl) {
        setError(json.message || `Upload gagal dengan status ${response.status}`)
        return
      }

      updateField(fieldName, json.data.publicUrl)
      setSuccess(`Upload ${fieldName} berhasil. URL sudah masuk ke form.`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload gagal.')
    } finally {
      setUploadingField('')
      event.target.value = ''
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const activeToken = token || getStoredAdminToken()
      if (tokenRequired && !activeToken) {
        setError('Token admin tidak ditemukan. Login ulang di /admin/login.')
        return
      }

      const response = await fetch(endpoint, {
        method: isEditing ? 'PATCH' : 'POST',
        headers: authHeaders(activeToken),
        body: JSON.stringify(cleanPayload(form, fields)),
      })

      const json = await readApiResponse(response)
      setResult(json)

      if (!response.ok || json.ok === false) {
        setError(json.message || `Request gagal dengan status ${response.status}`)
      } else {
        setSuccess(isEditing ? 'Data berhasil diperbarui.' : 'Data berhasil disimpan.')
        setForm(initialValues)
        setCustomSelectFields({})
        await loadData()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request gagal.')
    } finally {
      setLoading(false)
    }
  }

  async function removeRow(id: unknown) {
    if (!id) return
    const confirmed = window.confirm('Hapus data ini?')
    if (!confirmed) return

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const activeToken = token || getStoredAdminToken()
      if (tokenRequired && !activeToken) {
        setError('Token admin tidak ditemukan. Login ulang di /admin/login.')
        return
      }

      const response = await fetch(`${endpoint}?id=${encodeURIComponent(String(id))}`, {
        method: 'DELETE',
        headers: authHeaders(activeToken, false),
      })
      const json = await readApiResponse(response)
      setResult(json)

      if (!response.ok || json.ok === false) {
        setError(json.message || `Delete gagal dengan status ${response.status}`)
      } else {
        setSuccess('Data berhasil dihapus.')
        await loadData()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete gagal.')
    } finally {
      setLoading(false)
    }
  }

  const filteredRows = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    if (!keyword) return rows
    return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(keyword))
  }, [rows, search])

  return (
    <AdminAuthGuard>
      <section className="mx-auto max-w-6xl px-4 py-8">
        <Link href="/admin" className="font-black text-mosque-800 underline">
          ← Kembali ke Dashboard Admin
        </Link>

        <div className="mt-5 rounded-3xl border-2 border-mosque-900 bg-mosque-900 p-6 text-white shadow-brutal">
          <p className="text-sm font-black uppercase text-gold">Admin Modul</p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl font-semibold text-mosque-100">{description}</p>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[380px_1fr]">
          <div className="space-y-5">
            {tokenRequired && (
              <Card className="bg-gold">
                <h2 className="text-lg font-black">Sesi Admin Aktif</h2>
                <p className="mt-2 text-sm font-bold text-mosque-900/70">
                  Sesi admin aktif. Perubahan data akan disimpan setelah tombol simpan ditekan.
                </p>
                <div className="mt-4">
                  <AdminLogoutButton />
                </div>
              </Card>
            )}

            <Card className="bg-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black">{isEditing ? 'Edit Data' : 'Form Input'}</h2>
                  {helper ? <p className="mt-2 text-sm font-semibold text-mosque-900/70">{helper}</p> : null}
                </div>
                {isEditing ? <Button type="button" variant="outline" onClick={resetForm}>Batal</Button> : null}
              </div>

              <form className="mt-4 space-y-3" onSubmit={submit}>
                {fields.map((field) => (
                  <label key={field.name} className="block">
                    <span className="text-sm font-black text-mosque-900">{field.label}</span>
                    {field.type === 'textarea' ? (
                      <textarea
                        required={field.required}
                        value={form[field.name] || ''}
                        onChange={(event) => updateField(field.name, event.target.value)}
                        placeholder={field.placeholder}
                        rows={4}
                        className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        required={field.required}
                        value={form[field.name] || ''}
                        onChange={(event) => updateField(field.name, event.target.value)}
                        className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
                      >
                        <option value="">Pilih</option>
                        {(field.options || []).map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : field.type === 'select-custom' ? (
                      <div className="mt-1 space-y-2">
                        {customSelectFields[field.name] ? (
                          <>
                            <input
                              required={field.required}
                              type="text"
                              value={form[field.name] || ''}
                              onChange={(event) => updateField(field.name, event.target.value)}
                              placeholder={field.placeholder || `Isi ${field.label.toLowerCase()} manual`}
                              className="w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                updateField(field.name, '')
                                setCustomSelectFields((prev) => ({ ...prev, [field.name]: false }))
                              }}
                              className="rounded-xl border-2 border-mosque-900 bg-mosque-50 px-3 py-2 text-xs font-black text-mosque-900 shadow-brutal"
                            >
                              Pilih dari daftar
                            </button>
                          </>
                        ) : (
                          <>
                            <select
                              required={field.required}
                              value={(field.options || []).includes(form[field.name] || '') ? form[field.name] : ''}
                              onChange={(event) => {
                                if (event.target.value === '__custom__') {
                                  updateField(field.name, '')
                                  setCustomSelectFields((prev) => ({ ...prev, [field.name]: true }))
                                  return
                                }

                                updateField(field.name, event.target.value)
                              }}
                              className="w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
                            >
                              <option value="">Pilih {field.label}</option>
                              {(field.options || []).map((option) => (
                                <option key={option} value={option}>{option}</option>
                              ))}
                              <option value="__custom__">Lainnya / isi manual</option>
                            </select>
                            <p className="text-xs font-bold text-mosque-900/60">
                              Pilih jabatan dari daftar atau pilih “Lainnya / isi manual”.
                            </p>
                          </>
                        )}
                      </div>
                    ) : field.type === 'image' ? (
                      <div className="mt-1 space-y-2">
                        <input
                          required={field.required}
                          type="url"
                          value={form[field.name] || ''}
                          onChange={(event) => updateField(field.name, event.target.value)}
                          placeholder={field.placeholder || 'https://... atau upload gambar'}
                          className="w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
                        />
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                          onChange={(event) => uploadImage(field.name, event)}
                          className="w-full rounded-xl border-2 border-mosque-900 bg-mosque-50 px-3 py-2 text-sm font-bold outline-none"
                        />
                        {uploadingField === field.name ? (
                          <p className="text-xs font-black text-mosque-700">Mengupload gambar...</p>
                        ) : null}
                        {form[field.name] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={form[field.name]} alt={field.label} className="h-28 w-full rounded-xl border-2 border-mosque-900 object-cover" />
                        ) : null}
                      </div>
                    ) : (
                      <input
                        required={field.required}
                        type={field.type || 'text'}
                        value={form[field.name] || ''}
                        onChange={(event) => updateField(field.name, event.target.value)}
                        placeholder={field.placeholder}
                        className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
                      />
                    )}
                  </label>
                ))}

                <Button className="w-full" type="submit" disabled={loading}>
                  {loading ? 'Memproses...' : isEditing ? 'Simpan Perubahan' : submitLabel}
                </Button>
              </form>
            </Card>
          </div>

          <div className="space-y-5">
            {error ? (
              <div className="rounded-2xl border-2 border-red-900 bg-red-100 p-4 font-black text-red-900">
                {error}
              </div>
            ) : null}

            {success ? (
              <div className="rounded-2xl border-2 border-mosque-900 bg-green-100 p-4 font-black text-mosque-900">
                {success}
              </div>
            ) : null}

            {result ? (
              <Card className="bg-mosque-50">
                <h2 className="text-lg font-black">Status Penyimpanan</h2>
                <p className="mt-3 text-sm font-bold">{result.message || (result.ok === false ? 'Request gagal.' : 'Data siap ditampilkan.')}</p>
              </Card>
            ) : null}

            <Card className="bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black">{listTitle}</h2>
                  <p className="mt-1 text-sm font-bold text-mosque-900/60">
                    Total tampil: {filteredRows.length} / {rows.length}
                  </p>
                </div>
                <Button type="button" onClick={loadData} disabled={loading}>Refresh</Button>
              </div>

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari data..."
                className="mt-4 w-full rounded-xl border-2 border-mosque-900 px-3 py-2 font-semibold outline-none"
              />

              <div className="mt-5 space-y-3">
                {filteredRows.length === 0 ? (
                  <p className="rounded-2xl bg-mosque-50 p-4 font-bold text-mosque-900/70">
                    Data belum ada atau tidak cocok dengan pencarian.
                  </p>
                ) : filteredRows.map((row, index) => {
                  const visibleFields = listFields?.length ? listFields : Object.keys(row).slice(0, 8)
                  return (
                    <div key={String(row.id || index)} className="rounded-2xl border-2 border-mosque-900 bg-mosque-50 p-4">
                      <div className="grid gap-2 text-sm md:grid-cols-2">
                        {visibleFields.map((field) => (
                          <p key={field} className="break-words">
                            <span className="font-black">{field}: </span>
                            <span className="font-semibold text-mosque-900/75">{valueToString(row[field]) || '-'}</span>
                          </p>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {row.id ? (
                          <Button type="button" variant="outline" onClick={() => editRow(row)}>
                            Edit
                          </Button>
                        ) : null}
                        {allowDelete && row.id ? (
                          <Button type="button" variant="danger" onClick={() => removeRow(row.id)}>
                            Hapus
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </AdminAuthGuard>
  )
}
