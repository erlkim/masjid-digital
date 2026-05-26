import Link from 'next/link'
import { CalendarClock, HandCoins, Home, MapPin, Moon } from 'lucide-react'

const items = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Sholat', href: '/jadwal-sholat', icon: CalendarClock },
  { label: 'Puasa', href: '/jadwal-puasa', icon: Moon },
  { label: 'Donasi', href: '/donasi', icon: HandCoins },
  { label: 'Kontak', href: '/kontak', icon: MapPin },
]

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-mosque-900 bg-white md:hidden">
      <div className="grid grid-cols-5">
        {items.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href} className="flex flex-col items-center gap-1 px-2 py-2 text-[11px] font-black text-mosque-900">
            <Icon size={19} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
