import PricingGrid from '@/components/PricingGrid'
import { getPricingTiers } from '@/lib/cosmic'

export const metadata = {
  title: 'Pricing - Bazi',
  description: 'Simple, transparent pricing for every business.',
}

export default async function PricingPage() {
  const tiers = await getPricingTiers()

  return (
    <div>
      <section className="gradient-bg py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Simple <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Scale up or down anytime.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {tiers.length === 0 ? (
            <p className="text-center text-gray-500">No pricing tiers available yet.</p>
          ) : (
            <PricingGrid tiers={tiers} />
          )}
        </div>
      </section>
    </div>
  )
}