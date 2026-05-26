import { cn } from '@/lib/utils'

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-3xl border-2 border-mosque-900 bg-white p-5 shadow-brutal', className)}>
      {children}
    </div>
  )
}
