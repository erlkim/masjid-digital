'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export type NavbarLink = readonly [label: string, href: string]

export function MobileMenu({ links }: { links: readonly NavbarLink[] }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="xl:hidden">
      <button
        type="button"
        className="rounded-xl border-2 border-mosque-900 bg-white p-2 text-mosque-900 shadow-[3px_3px_0_#052e16] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        aria-controls="mobile-header-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open ? (
        <div
          id="mobile-header-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b-2 border-mosque-900 bg-white px-4 pb-5 shadow-[0_10px_0_rgba(5,46,22,0.16)]"
        >
          <div className="mx-auto grid max-w-7xl gap-2 pt-2 sm:grid-cols-2">
            {links.map(([label, href]) => {
              const active = pathname === href

              return (
                <Link
                  key={href}
                  href={href}
                  className={
                    active
                      ? 'rounded-2xl border-2 border-mosque-900 bg-gold px-4 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16]'
                      : 'rounded-2xl border-2 border-mosque-900 bg-mosque-50 px-4 py-3 text-sm font-black text-mosque-950 shadow-[4px_4px_0_#052e16]'
                  }
                >
                  {label}
                </Link>
              )
            })}

            <Link
              href="/admin"
              className="rounded-2xl border-2 border-mosque-900 bg-mosque-700 px-4 py-3 text-sm font-black text-white shadow-[4px_4px_0_#052e16]"
            >
              Admin Panel
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}
