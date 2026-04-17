// app/docs/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getDocumentationPage, getDocumentationPages, getMetafieldValue } from '@/lib/cosmic'

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getDocumentationPage(slug)

  if (!page) {
    notFound()
  }

  const allPages = await getDocumentationPages()
  const category = getMetafieldValue(page.metadata?.category)
  const relatedPages = allPages.filter(
    (p) => getMetafieldValue(p.metadata?.category) === category && p.id !== page.id
  ).slice(0, 5)

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1">
            <Link href="/docs" className="text-sm text-brand-600 hover:text-brand-700 font-medium mb-6 inline-block">
              ← All Docs
            </Link>
            {relatedPages.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {relatedPages.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/docs/${p.slug}`}
                        className="text-gray-600 hover:text-brand-600 text-sm block py-1"
                      >
                        {getMetafieldValue(p.metadata?.page_title) || p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          <article className="lg:col-span-3">
            {category && (
              <span className="inline-block bg-brand-100 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                {category}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              {getMetafieldValue(page.metadata?.page_title) || page.title}
            </h1>
            {page.metadata?.summary && (
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {getMetafieldValue(page.metadata.summary)}
              </p>
            )}
            {page.metadata?.content && (
              <div
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
                dangerouslySetInnerHTML={{ __html: getMetafieldValue(page.metadata.content) }}
              />
            )}
          </article>
        </div>
      </div>
    </div>
  )
}