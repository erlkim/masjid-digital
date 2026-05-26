import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger'

const buttonStyles: Record<ButtonVariant, string> = {
  primary: 'bg-mosque-700 text-white border-mosque-900 hover:-translate-y-0.5',
  secondary: 'bg-gold text-mosque-900 border-mosque-900 hover:-translate-y-0.5',
  outline: 'bg-white text-mosque-900 border-mosque-900 hover:bg-mosque-50',
  danger: 'bg-red-600 text-white border-red-950 hover:-translate-y-0.5',
}

const baseButtonClass =
  'inline-flex min-h-11 w-full items-center justify-center rounded-2xl border-2 px-4 py-3 text-center text-sm font-black shadow-[4px_4px_0_#052e16] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto sm:px-5 sm:shadow-brutal'

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  className?: string
}) {
  return (
    <Link href={href} className={cn(baseButtonClass, buttonStyles[variant], className)}>
      {children}
    </Link>
  )
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: ButtonVariant
}) {
  return (
    <button type={type} className={cn(baseButtonClass, buttonStyles[variant], className)} {...props}>
      {children}
    </button>
  )
}
