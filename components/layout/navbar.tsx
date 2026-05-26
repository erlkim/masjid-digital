import Link from 'next/link'
import { MobileMenu } from '@/components/layout/mobile-menu'
import { getMosqueProfile } from '@/lib/public-data'

const links = [
  ['Profil', '/profil'],
  ['Jadwal', '/jadwal-sholat'],
  ['Puasa', '/jadwal-puasa'],
  ['Kajian', '/kajian'],
  ['Kitab', '/kitab'],
  ['Doa', '/doa'],
  ['Cari', '/cari'],
  ['Petugas', '/jadwal-petugas'],
  ['Program', '/program'],
  ['Donasi', '/donasi'],
  ['Kontak', '/kontak'],
] as const

export async function Navbar() {
  const mosque = await getMosqueProfile()

  return (
    <header className="sticky top-0 z-50 border-b-2 border-mosque-900 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5">
        <Link href="/" className="min-w-0 flex flex-1 items-center gap-3 font-black text-mosque-900 lg:flex-none">
          {mosque.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mosque.logo_url} alt={mosque.name} className="h-10 w-10 rounded-2xl border-2 border-mosque-900 object-cover shadow-[4px_4px_0_#052e16]" />
          ) : (
            <span className="grid h-10 w-10 place-items-center rounded-2xl border-2 border-mosque-900 bg-gold shadow-[4px_4px_0_#052e16]">م</span>
          )}
          <span className="max-w-[58vw] truncate leading-tight sm:max-w-none">{mosque.name}</span>
        </Link>
        <nav className="hidden items-center gap-1 xl:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-xl px-3 py-2 text-sm font-bold text-mosque-900 hover:bg-mosque-100">
              {label}
            </Link>
          ))}
          <Link href="/admin" className="ml-2 rounded-xl border-2 border-mosque-900 bg-mosque-700 px-4 py-2 text-sm font-black text-white shadow-[4px_4px_0_#052e16]">
            Admin
          </Link>
        </nav>
        <MobileMenu links={links} />
      </div>
    </header>
  )
}
