import { cn } from '@/lib/utils'

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-2xl border-2 border-mosque-900 bg-white p-4 shadow-[4px_4px_0_#052e16] sm:rounded-3xl sm:p-5 sm:shadow-brutal', className)}>
      {children}
    </div>
  )
}
