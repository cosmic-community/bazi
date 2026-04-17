import FeatureCard from '@/components/FeatureCard'
import { getFeatures } from '@/lib/cosmic'

export const metadata = {
  title: 'Features - Bazi',
  description: 'Explore all the powerful features Bazi has to offer.',
}

export default async function FeaturesPage() {
  const features = await getFeatures()

  return (
    <div>
      <section className="gradient-bg py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            All <span className="gradient-text">Features</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover everything Bazi has to offer to help your business thrive.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {features.length === 0 ? (
            <p className="text-center text-gray-500">No features available yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}