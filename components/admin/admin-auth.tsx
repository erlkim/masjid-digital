'use client'

import { FormEvent, ReactNode, useEffect, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { createSupabaseBrowser, isSupabaseConfigured } from '@/lib/supabase'
import { Button, ButtonLink } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const TOKEN_KEY = 'ADMIN_API_TOKEN'
const AUTH_MODE_KEY = 'ADMIN_AUTH_MODE'

type VerifyResponse = {
  ok?: boolean
  mode?: string
  email?: string
  message?: string
}

export function getStoredAdminToken() {
  if (typeof window === 'undefined') return ''
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setStoredAdminToken(token: string, mode = 'token') {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(AUTH_MODE_KEY, mode)
}

export function clearStoredAdminToken() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(AUTH_MODE_KEY)
}

async function verifyAdminToken(token: string) {
  const response = await fetch('/api/admin/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  })

  const json = (await response.json().catch(() => ({}))) as VerifyResponse
  return { response, json }
}

export function AdminAuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('Memeriksa akses admin...')

  useEffect(() => {
    let mounted = true

    async function run() {
      const token = getStoredAdminToken()
      if (!token) {
        router.replace(`/admin/login?next=${encodeURIComponent(pathname || '/admin')}`)
        return
      }

      try {
        const { response, json } = await verifyAdminToken(token)
        if (!response.ok || json.ok === false) {
          clearStoredAdminToken()
          router.replace(`/admin/login?next=${encodeURIComponent(pathname || '/admin')}`)
          return
        }

        if (mounted) setReady(true)
      } catch {
        if (mounted) {
          setMessage('Akses tersimpan, tetapi validasi API gagal. Cek koneksi server atau jalankan npm run dev ulang.')
          setReady(true)
        }
      }
    }

    void run()
    return () => {
      mounted = false
    }
  }, [pathname, router])

  if (!ready) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-10">
        <Card className="bg-white">
          <p className="font-black text-mosque-900">{message}</p>
          <p className="mt-2 text-sm font-semibold text-mosque-900/70">Kalau belum login, kamu akan diarahkan ke halaman login admin.</p>
        </Card>
      </section>
    )
  }

  return <>{children}</>
}

export function AdminLoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams.get('next') || '/admin'
  const [mode, setMode] = useState<'supabase' | 'token'>('supabase')
  const [token, setToken] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    setToken(getStoredAdminToken())
  }, [])

  async function loginWithToken() {
    const cleanToken = token.trim()
    const { response, json } = await verifyAdminToken(cleanToken)

    if (!response.ok || json.ok === false) {
      throw new Error(json.message || 'Token admin tidak valid.')
    }

    setStoredAdminToken(cleanToken, json.mode || 'token')
    setMessage('Login admin berhasil. Mengalihkan ke dashboard...')
    router.replace(next)
  }

  async function loginWithSupabase() {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase Auth belum siap. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY.')
    }

    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error || !data.session?.access_token) {
      throw new Error(error?.message || 'Login Supabase Auth gagal.')
    }

    const accessToken = data.session.access_token
    const { response, json } = await verifyAdminToken(accessToken)
    if (!response.ok || json.ok === false) {
      await supabase.auth.signOut()
      throw new Error(json.message || 'Akun Supabase ini belum diizinkan sebagai admin.')
    }

    setStoredAdminToken(accessToken, 'supabase-auth')
    setMessage('Login Supabase Auth berhasil. Mengalihkan ke dashboard...')
    router.replace(next)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      if (mode === 'supabase') await loginWithSupabase()
      else await loginWithToken()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal login admin.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-10">
      <Card className="bg-gold">
        <p className="text-sm font-black uppercase text-mosque-800">Admin Login</p>
        <h1 className="mt-2 text-3xl font-black text-mosque-950">Masuk Panel Pengurus</h1>
        <p className="mt-3 text-sm font-bold text-mosque-900/75">Masuk memakai akun Supabase Auth atau token admin.</p>

        <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border-2 border-mosque-900 bg-white p-2">
          <button
            type="button"
            onClick={() => setMode('supabase')}
            className={`rounded-xl px-3 py-2 text-sm font-black ${mode === 'supabase' ? 'bg-mosque-800 text-white' : 'bg-white text-mosque-900'}`}
          >
            Supabase Auth
          </button>
          <button
            type="button"
            onClick={() => setMode('token')}
            className={`rounded-xl px-3 py-2 text-sm font-black ${mode === 'token' ? 'bg-mosque-800 text-white' : 'bg-white text-mosque-900'}`}
          >
            Token
          </button>
        </div>

        <form className="mt-5 space-y-4" onSubmit={submit}>
          {mode === 'supabase' ? (
            <>
              <label className="block">
                <span className="text-sm font-black text-mosque-950">Email Admin</span>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@masjid.com"
                  className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold outline-none"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm font-black text-mosque-950">Password</span>
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="password admin"
                  className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold outline-none"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </label>
            </>
          ) : (
            <label className="block">
              <span className="text-sm font-black text-mosque-950">Token Admin</span>
              <input
                value={token}
                onChange={(event) => setToken(event.target.value)}
                placeholder="masukkan token admin"
                className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold outline-none"
                autoComplete="off"
                required
              />
            </label>
          )}

          {error ? <p className="rounded-xl border-2 border-red-900 bg-red-100 p-3 text-sm font-black text-red-900">{error}</p> : null}
          {message ? <p className="rounded-xl border-2 border-mosque-900 bg-white p-3 text-sm font-black text-mosque-900">{message}</p> : null}

          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Memeriksa...' : 'Login Admin'}
          </Button>
        </form>

        <div className="mt-4">
          <ButtonLink href="/" variant="outline" className="w-full">Kembali ke Website</ButtonLink>
        </div>
      </Card>
    </section>
  )
}

export function AdminLogoutButton() {
  const router = useRouter()

  async function logout() {
    try {
      if (isSupabaseConfigured()) {
        await createSupabaseBrowser().auth.signOut()
      }
    } catch {
      // abaikan, tetap hapus localStorage
    }

    clearStoredAdminToken()
    router.push('/admin/login')
  }

  return (
    <Button type="button" variant="outline" onClick={logout}>
      Logout
    </Button>
  )
}
