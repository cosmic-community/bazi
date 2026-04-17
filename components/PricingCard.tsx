import { getMetafieldValue } from '@/lib/cosmic'
import type { PricingTier } from '@/types'

export default function PricingCard({ tier }: { tier: PricingTier }) {
  const planName = getMetafieldValue(tier.metadata?.plan_name) || tier.title
  const price = tier.metadata?.price
  const currency = getMetafieldValue(tier.metadata?.currency) || 'USD'
  const billingPeriod = getMetafieldValue(tier.metadata?.billing_period)
  const description = getMetafieldValue(tier.metadata?.description)
  const featuresList = getMetafieldValue(tier.metadata?.features_list)
  const highlighted = tier.metadata?.highlighted === true
  const ctaText = getMetafieldValue(tier.metadata?.cta_text) || 'Get Started'

  const currencySymbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : currency + ' '

  const features = featuresList
    ? featuresList.split('\n').map((f) => f.trim()).filter(Boolean)
    : []

  return (
    <div
      className={`relative rounded-2xl p-8 ${
        highlighted
          ? 'bg-gradient-to-br from-brand-600 to-brand-700 text-white shadow-2xl scale-105'
          : 'bg-white border border-gray-200'
      } transition-all`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-xs font-bold px-4 py-1 rounded-full">
          MOST POPULAR
        </div>
      )}

      <h3 className={`text-2xl font-bold mb-2 ${highlighted ? 'text-white' : 'text-gray-900'}`}>
        {planName}
      </h3>

      {description && (
        <p className={`text-sm mb-6 ${highlighted ? 'text-brand-100' : 'text-gray-600'}`}>
          {description}
        </p>
      )}

      <div className="mb-6">
        <span className={`text-5xl font-extrabold ${highlighted ? 'text-white' : 'text-gray-900'}`}>
          {currencySymbol}
          {price !== undefined && price !== null ? price : '—'}
        </span>
        {billingPeriod && (
          <span className={`text-base ml-2 ${highlighted ? 'text-brand-100' : 'text-gray-500'}`}>
            /{billingPeriod}
          </span>
        )}
      </div>

      {features.length > 0 && (
        <ul className="space-y-3 mb-8">
          {features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <svg
                className={`w-5 h-5 flex-shrink-0 mt-0.5 ${highlighted ? 'text-green-300' : 'text-green-500'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className={`text-sm ${highlighted ? 'text-brand-50' : 'text-gray-700'}`}>
                {feat}
              </span>
            </li>
          ))}
        </ul>
      )}

      <button
        className={`w-full py-3 rounded-xl font-semibold transition-all ${
          highlighted
            ? 'bg-white text-brand-700 hover:bg-brand-50'
            : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}
      >
        {ctaText}
      </button>
    </div>
  )
}