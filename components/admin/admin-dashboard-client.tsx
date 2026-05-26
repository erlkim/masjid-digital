'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { CalendarClock, HandCoins, BookOpen, ImageIcon, Megaphone, Moon, Newspaper, RefreshCcw, Settings, UploadCloud, UsersRound, WalletCards } from 'lucide-react'
import { AdminAuthGuard, AdminLogoutButton, getStoredAdminToken } from '@/components/admin/admin-auth'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatRupiah } from '@/lib/utils'

type ApiResponse = {
  ok?: boolean
  source?: string
  message?: string
  data?: unknown
  meta?: unknown
}

type FinanceRow = {
  type?: string
  amount?: number | string
}

type DashboardState = {
  events: ApiResponse | null
  announcements: ApiResponse | null
  articles: ApiResponse | null
  fasting: ApiResponse | null
  finance: ApiResponse | null
  donations: ApiResponse | null
  gallery: ApiResponse | null
  mosque: ApiResponse | null
  officials: ApiResponse | null
  banners: ApiResponse | null
  programs: ApiResponse | null
  duties: ApiResponse | null
  confirmations: ApiResponse | null
  books: ApiResponse | null
}

const modules = [
  { title: 'Profil Masjid', desc: 'Ubah nama, alamat, kontak, logo, dan maps.', icon: Settings, href: '/admin/profil' },
  { title: 'Banner Homepage', desc: 'Kelola banner utama, gambar, link, dan urutan tampil.', icon: Megaphone, href: '/admin/banner' },
  { title: 'Kajian', desc: 'Tambah agenda, pemateri, jadwal, dan poster.', icon: CalendarClock, href: '/admin/kajian' },
  { title: 'Jadwal Puasa', desc: 'Kelola jadwal imsakiyah Ramadhan wilayah Kab. Blitar.', icon: Moon, href: '/admin/jadwal-puasa' },
  { title: 'Jadwal Petugas', desc: 'Kelola imam, khatib, muadzin, dan bilal.', icon: CalendarClock, href: '/admin/jadwal-petugas' },
  { title: 'Pengurus Masjid', desc: 'Kelola nama, jabatan, kontak, dan foto pengurus.', icon: UsersRound, href: '/admin/pengurus' },
  { title: 'Pengumuman', desc: 'Kelola informasi resmi dari DKM.', icon: Megaphone, href: '/admin/pengumuman' },
  { title: 'Kitab Islam', desc: 'Kelola daftar kitab, kategori, link baca, dan file PDF.', icon: BookOpen, href: '/admin/kitab' },
  { title: 'Isi Kitab', desc: 'Kelola bab, matan, terjemah, dan catatan kajian kitab.', icon: BookOpen, href: '/admin/kitab/isi' },
  { title: 'Donasi', desc: 'Kelola rekening, QRIS, dan kategori infaq.', icon: HandCoins, href: '/admin/donasi' },
  { title: 'Konfirmasi Donasi', desc: 'Verifikasi donasi dan bukti transfer dari jamaah.', icon: HandCoins, href: '/admin/konfirmasi-donasi' },
  { title: 'Program Masjid', desc: 'Kelola program sosial, pendidikan, pembangunan, dan layanan umat.', icon: WalletCards, href: '/admin/program' },
  { title: 'Keuangan', desc: 'Input pemasukan dan pengeluaran masjid.', icon: WalletCards, href: '/admin/keuangan' },
  { title: 'Galeri', desc: 'Upload dokumentasi kegiatan dan album.', icon: ImageIcon, href: '/admin/galeri' },
  { title: 'Media', desc: 'Upload logo, QRIS, poster, cover, dan bukti transaksi.', icon: UploadCloud, href: '/admin/media' },
  { title: 'Artikel', desc: 'Tulis berita dan artikel dakwah.', icon: Newspaper, href: '/admin/artikel' },
]

const endpoints: Record<keyof DashboardState, string> = {
  events: '/api/events',
  announcements: '/api/announcements',
  articles: '/api/articles',
  fasting: '/api/fasting',
  finance: '/api/finance',
  donations: '/api/donation-accounts',
  gallery: '/api/gallery',
  mosque: '/api/mosque',
  officials: '/api/officials',
  banners: '/api/banners',
  programs: '/api/programs',
  duties: '/api/duty-schedules',
  confirmations: '/api/donation-confirmations',
  books: '/api/islamic-books',
}

function rowsFrom(value: unknown) {
  if (Array.isArray(value)) return value as Record<string, unknown>[]
  if (value && typeof value === 'object') return [value as Record<string, unknown>]
  return []
}

function sourceLabel(response: ApiResponse | null) {
  if (!response) return 'loading'
  return response.source || '-'
}

export function AdminDashboardClient() {
  const [data, setData] = useState<DashboardState>({
    events: null,
    announcements: null,
    articles: null,
    fasting: null,
    finance: null,
    donations: null,
    gallery: null,
    mosque: null,
    officials: null,
    banners: null,
    programs: null,
    duties: null,
    confirmations: null,
    books: null,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadDashboard() {
    setLoading(true)
    setError('')

    try {
      const entries = await Promise.all(
        Object.entries(endpoints).map(async ([key, endpoint]) => {
          const token = getStoredAdminToken()
          const response = await fetch(endpoint, { cache: 'no-store', headers: token ? { Authorization: `Bearer ${token}`, 'x-admin-token': token } : {} })
          const json = (await response.json().catch(() => ({ ok: false, message: 'Response JSON tidak valid.' }))) as ApiResponse
          return [key, json] as const
        }),
      )

      setData(Object.fromEntries(entries) as DashboardState)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat dashboard admin.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadDashboard()
  }, [])

  const stats = useMemo(() => {
    const financeRows = rowsFrom(data.finance?.data) as FinanceRow[]
    const income = financeRows
      .filter((item) => String(item.type).toLowerCase() === 'pemasukan')
      .reduce((sum, item) => sum + Number(item.amount || 0), 0)
    const expense = financeRows
      .filter((item) => String(item.type).toLowerCase() === 'pengeluaran')
      .reduce((sum, item) => sum + Number(item.amount || 0), 0)

    return {
      events: rowsFrom(data.events?.data).length,
      announcements: rowsFrom(data.announcements?.data).length,
      fasting: rowsFrom(data.fasting?.data).length,
      articles: rowsFrom(data.articles?.data).length,
      donations: rowsFrom(data.donations?.data).length,
      gallery: rowsFrom(data.gallery?.data).length,
      officials: rowsFrom(data.officials?.data).length,
      banners: rowsFrom(data.banners?.data).length,
      programs: rowsFrom(data.programs?.data).length,
      duties: rowsFrom(data.duties?.data).length,
      confirmations: rowsFrom(data.confirmations?.data).length,
      books: rowsFrom(data.books?.data).length,
      income,
      expense,
      balance: income - expense,
    }
  }, [data])

  return (
    <AdminAuthGuard>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-3xl border-2 border-mosque-900 bg-mosque-900 p-6 text-white shadow-brutal">
          <p className="text-sm font-black uppercase text-gold">Admin Panel</p>
          <h1 className="mt-2 text-4xl font-black">Dashboard Pengurus Masjid</h1>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="mt-3 max-w-2xl font-semibold text-mosque-100">
              Kelola informasi masjid, jadwal, pengurus, donasi, dan laporan dari satu tempat.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="secondary" onClick={loadDashboard} disabled={loading}>
                <RefreshCcw className="mr-2 h-4 w-4" /> {loading ? 'Memuat...' : 'Refresh'}
              </Button>
              <AdminLogoutButton />
            </div>
          </div>
        </div>

        {error ? (
          <div className="mt-6 rounded-2xl border-2 border-red-900 bg-red-100 p-4 font-black text-red-900">
            {error}
          </div>
        ) : null}

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <Card className="bg-white"><p className="font-black text-mosque-700">Kajian</p><p className="mt-2 text-4xl font-black">{stats.events}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Pengumuman</p><p className="mt-2 text-4xl font-black">{stats.announcements}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Artikel</p><p className="mt-2 text-4xl font-black">{stats.articles}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Kitab</p><p className="mt-2 text-4xl font-black">{stats.books}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Jadwal Puasa</p><p className="mt-2 text-4xl font-black">{stats.fasting}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Pengurus</p><p className="mt-2 text-4xl font-black">{stats.officials}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Banner</p><p className="mt-2 text-4xl font-black">{stats.banners}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Program</p><p className="mt-2 text-4xl font-black">{stats.programs}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Petugas</p><p className="mt-2 text-4xl font-black">{stats.duties}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Konfirmasi</p><p className="mt-2 text-4xl font-black">{stats.confirmations}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Rekening Donasi</p><p className="mt-2 text-4xl font-black">{stats.donations}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Galeri</p><p className="mt-2 text-4xl font-black">{stats.gallery}</p></Card>
          <Card className="bg-white"><p className="font-black text-mosque-700">Pemasukan</p><p className="mt-2 text-2xl font-black">{formatRupiah(stats.income)}</p></Card>
          <Card className="bg-gold"><p className="font-black text-mosque-700">Saldo Estimasi</p><p className="mt-2 text-2xl font-black">{formatRupiah(stats.balance)}</p></Card>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map(({ title, desc, icon: Icon, href }) => (
            <Card key={title}>
              <Icon className="text-mosque-700" />
              <h2 className="mt-4 text-xl font-black">{title}</h2>
              <p className="mt-2 text-sm font-semibold text-mosque-900/70">{desc}</p>
              <Link
                href={href}
                className="mt-5 inline-flex rounded-xl border-2 border-mosque-900 bg-gold px-4 py-2 text-sm font-black shadow-[3px_3px_0_#052e16] transition hover:-translate-y-0.5"
              >
                Kelola
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </AdminAuthGuard>
  )
}
