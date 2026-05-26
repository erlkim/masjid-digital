import { notFound } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { getArticleBySlug } from '@/lib/public-data'

export const dynamic = 'force-dynamic'

export default async function ArtikelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <Card>
        {article.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={article.cover_url} alt={article.title} className="mb-6 w-full rounded-2xl border-2 border-mosque-900" />
        ) : null}
        <p className="text-sm font-black text-mosque-700">{article.date}</p>
        <h1 className="mt-3 text-4xl font-black">{article.title}</h1>
        <p className="mt-6 leading-8 text-mosque-900/75">{article.content || article.excerpt}</p>
      </Card>
    </section>
  )
}
