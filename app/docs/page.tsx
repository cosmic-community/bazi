import Link from 'next/link'
import { getDocumentationPages } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Documentation - Bazi',
  description: 'Learn how to use Bazi with our comprehensive documentation.',
}

export default async function DocsPage() {
  const pages = await getDocumentationPages()

  // Group pages by category
  const grouped: Record<string, typeof pages> = {}
  pages.forEach((page) => {
    const category = getMetafieldValue(page.metadata?.category) || 'General'
    if (!grouped[category]) {
      grouped[category] = []
    }
    grouped[category].push(page)
  })

  const categories = Object.keys(grouped).sort()

  return (
    <div>
      <section className="gradient-bg py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Documentation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know to get started and master Bazi.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {pages.length === 0 ? (
            <p className="text-center text-gray-500">No documentation available yet.</p>
          ) : (
            <div className="space-y-12">
              {categories.map((category) => {
                const categoryPages = grouped[category]
                if (!categoryPages || categoryPages.length === 0) return null
                
                return (
                  <div key={category}>
                    <h2 className="text-2xl font-bold mb-6 text-gray-900 border-b border-gray-200 pb-3">
                      {category}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {categoryPages.map((page) => (
                        <Link
                          key={page.id}
                          href={`/docs/${page.slug}`}
                          className="block p-6 rounded-xl border border-gray-200 hover:border-brand-400 hover:shadow-lg transition-all group"
                        >
                          <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-brand-600 transition-colors">
                            {getMetafieldValue(page.metadata?.page_title) || page.title}
                          </h3>
                          {page.metadata?.summary && (
                            <p className="text-gray-600 text-sm">
                              {getMetafieldValue(page.metadata.summary)}
                            </p>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}