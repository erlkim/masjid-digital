'use client'

import { Copy } from 'lucide-react'
import { useState } from 'react'

export function CopyAccountButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
      window.prompt('Salin nomor rekening ini:', value)
    }
  }

  return (
    <button onClick={copy} className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-mosque-900 bg-mosque-900 px-4 py-3 text-sm font-black text-white shadow-[4px_4px_0_#052e16]" type="button">
      <Copy size={18} /> {copied ? 'Nomor Tersalin' : 'Salin Nomor Rekening'}
    </button>
  )
}
