import TestimonialCard from '@/components/TestimonialCard'
import type { Testimonial } from '@/types'

export default function TestimonialsGrid({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials || testimonials.length === 0) {
    return <p className="text-center text-gray-500">No testimonials available.</p>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {testimonials.map((testimonial) => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
      ))}
    </div>
  )
}