import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { getArticles } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function ArtikelPage() {
  const articles = await getArticles()

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-black uppercase text-mosque-700">Artikel Dakwah</p>
      <h1 className="mt-2 text-4xl font-black">Berita & Artikel</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {articles.map((article) => (
          <Card key={article.slug}>
            {article.cover_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={article.cover_url} alt={article.title} className="mb-4 h-48 w-full rounded-2xl border-2 border-mosque-900 object-cover" />
            ) : null}
            <p className="text-sm font-black text-mosque-700">{article.date}</p>
            <h2 className="mt-3 text-2xl font-black">{article.title}</h2>
            <p className="mt-3 leading-7 text-mosque-900/75">{article.excerpt}</p>
            <Link href={`/artikel/${article.slug}`} className="mt-5 inline-flex rounded-xl border-2 border-mosque-900 bg-gold px-4 py-2 text-sm font-black shadow-[3px_3px_0_#052e16]">Baca Artikel</Link>
          </Card>
        ))}
      </div>
    </section>
  )
}
