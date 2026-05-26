'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="bg-mosque-50 px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Card className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border-2 border-mosque-900 bg-red-100 shadow-[4px_4px_0_#052e16]">
            <AlertTriangle className="h-8 w-8 text-red-700" />
          </div>
          <p className="mt-6 text-sm font-black uppercase tracking-wide text-red-700">Terjadi Error</p>
          <h1 className="mt-2 text-4xl font-black text-mosque-900">Halaman gagal dimuat</h1>
          <p className="mx-auto mt-4 max-w-xl font-semibold text-mosque-900/70">
            Coba muat ulang. Jika masih error, cek koneksi Supabase, environment Vercel, dan endpoint API.
          </p>
          <div className="mt-8 flex justify-center">
            <Button onClick={() => reset()} variant="primary">
              <RefreshCw className="mr-2 h-4 w-4" />
              Muat Ulang
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
