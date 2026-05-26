import { Suspense } from 'react'
import { AdminLoginForm } from '@/components/admin/admin-auth'

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-xl px-4 py-10 font-black">Memuat login admin...</div>}>
      <AdminLoginForm />
    </Suspense>
  )
}
