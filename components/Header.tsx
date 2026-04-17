import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-pink-500 flex items-center justify-center text-white font-bold">
              B
            </div>
            <span className="text-xl font-bold">Bazi</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors">
              Pricing
            </Link>
            <Link href="/docs" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors">
              Docs
            </Link>
            <Link href="/testimonials" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors">
              Testimonials
            </Link>
          </div>

          <Link
            href="/pricing"
            className="hidden md:inline-block bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  )
}