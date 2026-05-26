import Link from 'next/link'
import { BookHeart, CalendarClock, HandCoins, Home, Moon, Search } from 'lucide-react'

const items = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Sholat', href: '/jadwal-sholat', icon: CalendarClock },
  { label: 'Puasa', href: '/jadwal-puasa', icon: Moon },
  { label: 'Doa', href: '/doa', icon: BookHeart },
  { label: 'Cari', href: '/cari', icon: Search },
  { label: 'Donasi', href: '/donasi', icon: HandCoins },
]

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-mosque-900 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="grid grid-cols-6">
        {items.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href} className="flex min-h-[64px] flex-col items-center justify-center gap-1 px-1 py-2 text-[10px] font-black text-mosque-900 transition active:bg-mosque-100 sm:text-[11px]">
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
