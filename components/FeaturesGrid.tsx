import FeatureCard from '@/components/FeatureCard'
import type { Feature } from '@/types'

export default function FeaturesGrid({ features }: { features: Feature[] }) {
  if (!features || features.length === 0) {
    return <p className="text-center text-gray-500">No features available.</p>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature) => (
        <FeatureCard key={feature.id} feature={feature} />
      ))}
    </div>
  )
}