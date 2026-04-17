import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import PricingGrid from '@/components/PricingGrid'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import CTASection from '@/components/CTASection'
import { getFeatures, getPricingTiers, getFeaturedTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [features, pricingTiers, testimonials] = await Promise.all([
    getFeatures(),
    getPricingTiers(),
    getFeaturedTestimonials(),
  ])

  return (
    <>
      <Hero />
      
      <section id="features" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Features</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything you need to <span className="gradient-text">succeed</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to help your business grow and scale efficiently.
            </p>
          </div>
          <FeaturesGrid features={features.slice(0, 6)} />
        </div>
      </section>

      <section id="pricing" className="py-20 md:py-28 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Pricing</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, <span className="gradient-text">transparent</span> pricing
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the plan that's right for your business. No hidden fees.
            </p>
          </div>
          <PricingGrid tiers={pricingTiers} />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section id="testimonials" className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Testimonials</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Loved by <span className="gradient-text">thousands</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See what our customers have to say about Bazi.
              </p>
            </div>
            <TestimonialsGrid testimonials={testimonials} />
          </div>
        </section>
      )}

      <CTASection />
    </>
  )
}