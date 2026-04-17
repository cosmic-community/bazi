import PricingCard from '@/components/PricingCard'
import type { PricingTier } from '@/types'

export default function PricingGrid({ tiers }: { tiers: PricingTier[] }) {
  if (!tiers || tiers.length === 0) {
    return <p className="text-center text-gray-500">No pricing tiers available.</p>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {tiers.map((tier) => (
        <PricingCard key={tier.id} tier={tier} />
      ))}
    </div>
  )
}