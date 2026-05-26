export default function Loading() {
  return (
    <div className="bg-mosque-50 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border-2 border-mosque-900 bg-white p-8 shadow-brutal">
          <div className="h-5 w-40 animate-pulse rounded-full bg-mosque-100" />
          <div className="mt-5 h-10 w-3/4 animate-pulse rounded-2xl bg-mosque-100" />
          <div className="mt-4 h-5 w-full animate-pulse rounded-full bg-mosque-100" />
          <div className="mt-2 h-5 w-2/3 animate-pulse rounded-full bg-mosque-100" />
        </div>
      </div>
    </div>
  )
}
