import { getMosqueProfile } from '@/lib/public-data'

export async function Footer() {
  const mosque = await getMosqueProfile()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-mosque-900 bg-mosque-900 pb-20 pt-10 text-white md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-black">{mosque.name}</h2>
          <p className="mt-2 text-sm text-mosque-100">{mosque.tagline}</p>
        </div>
        <div>
          <h3 className="font-black">Alamat</h3>
          <p className="mt-2 text-sm text-mosque-100">{mosque.address}</p>
        </div>
        <div>
          <h3 className="font-black">Kontak</h3>
          <p className="mt-2 text-sm text-mosque-100">WA: {mosque.phone}</p>
          <p className="text-sm text-mosque-100">Email: {mosque.email}</p>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-white/20 px-4 pt-5 text-center text-sm font-bold text-mosque-100">
        © {year} {mosque.name}. Powered by Erlkim Dev Ndeso ❤
      </div>
    </footer>
  )
}
