'use client'

import { FormEvent, useState } from 'react'
import { Button } from '@/components/ui/button'

export function DonationConfirmationForm() {
  const [form, setForm] = useState({
    donor_name: '',
    donor_phone: '',
    category: 'Infaq Masjid',
    amount: '',
    payment_method: 'Transfer Bank',
    proof_url: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  function update(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setSuccess('')
    setError('')

    try {
      const response = await fetch('/api/donation-confirmations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const json = await response.json().catch(() => ({ ok: false, message: 'Response tidak valid.' }))
      if (!response.ok || json.ok === false) throw new Error(json.message || 'Konfirmasi gagal dikirim.')
      setSuccess('Konfirmasi donasi berhasil dikirim. Pengurus akan memeriksa data kamu.')
      setForm({ donor_name: '', donor_phone: '', category: 'Infaq Masjid', amount: '', payment_method: 'Transfer Bank', proof_url: '', message: '' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Konfirmasi gagal dikirim.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={submit}>
      <label className="block">
        <span className="text-sm font-black">Nama Donatur</span>
        <input value={form.donor_name} onChange={(e) => update('donor_name', e.target.value)} className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold" required />
      </label>
      <label className="block">
        <span className="text-sm font-black">Nomor WhatsApp</span>
        <input value={form.donor_phone} onChange={(e) => update('donor_phone', e.target.value)} className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold" placeholder="628..." />
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-black">Kategori</span>
          <select value={form.category} onChange={(e) => update('category', e.target.value)} className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold">
            {['Infaq Masjid', 'Pembangunan', 'Jumat Berkah', 'Santunan Yatim', 'TPQ / Pendidikan', 'Operasional'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-black">Nominal</span>
          <input value={form.amount} onChange={(e) => update('amount', e.target.value)} type="number" min="0" className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold" required />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-black">Metode Pembayaran</span>
        <input value={form.payment_method} onChange={(e) => update('payment_method', e.target.value)} className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold" />
      </label>
      <label className="block">
        <span className="text-sm font-black">Link Bukti Transfer</span>
        <input value={form.proof_url} onChange={(e) => update('proof_url', e.target.value)} className="mt-1 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold" placeholder="Opsional: link Google Drive / foto bukti" />
      </label>
      <label className="block">
        <span className="text-sm font-black">Catatan</span>
        <textarea value={form.message} onChange={(e) => update('message', e.target.value)} className="mt-1 min-h-28 w-full rounded-xl border-2 border-mosque-900 px-3 py-3 font-semibold" />
      </label>
      {success ? <p className="rounded-xl border-2 border-mosque-900 bg-mosque-100 p-3 font-black text-mosque-900">{success}</p> : null}
      {error ? <p className="rounded-xl border-2 border-red-900 bg-red-100 p-3 font-black text-red-900">{error}</p> : null}
      <Button type="submit" disabled={loading}>{loading ? 'Mengirim...' : 'Kirim Konfirmasi'}</Button>
    </form>
  )
}
