import { getMetafieldValue } from '@/lib/cosmic'
import type { Feature } from '@/types'

export default function FeatureCard({ feature }: { feature: Feature }) {
  const name = getMetafieldValue(feature.metadata?.name) || feature.title
  const shortDesc = getMetafieldValue(feature.metadata?.short_description)
  const fullDesc = getMetafieldValue(feature.metadata?.full_description)
  const icon = getMetafieldValue(feature.metadata?.icon)
  const image = feature.metadata?.image

  return (
    <div className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-brand-200 hover:shadow-xl transition-all duration-300">
      {image?.imgix_url && (
        <div className="mb-6 overflow-hidden rounded-xl">
          <img
            src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={200}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      
      {icon && !image && (
        <div className="text-5xl mb-4">{icon}</div>
      )}

      <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-brand-600 transition-colors">
        {name}
      </h3>
      
      {shortDesc && (
        <p className="text-gray-600 mb-3">{shortDesc}</p>
      )}
      
      {fullDesc && (
        <p className="text-sm text-gray-500 leading-relaxed">{fullDesc}</p>
      )}
    </div>
  )
}