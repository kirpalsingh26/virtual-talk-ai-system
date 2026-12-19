import { Link } from 'react-router-dom'
import CtaSection from '../components/sections/CtaSection'
import FeaturesSection from '../components/sections/FeaturesSection'
import HeroSection from '../components/sections/HeroSection'
import PrivacySection from '../components/sections/PrivacySection'
import StatsSection from '../components/sections/StatsSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'

const ecosystemItems = [
  'AI Friend Chat',
  'Business Support',
  'Secure Calls',
  'Cross-device Sync',
  'Team Spaces',
  'Media Sharing',
]

const quickNav = [
  { label: 'Explore Features', to: '/features' },
  { label: 'See Security', to: '/security' },
  { label: 'Get Support', to: '/support' },
  { label: 'Download App', to: '/download' },
]

function HomePage() {
  return (
    <main>
      <HeroSection />

      <section className="mx-auto w-full max-w-7xl px-6 pb-2 lg:px-8">
        <div className="animate-fade-up overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="flex flex-wrap items-center justify-center gap-3 bg-gradient-to-r from-brand-50 via-white to-brand-50 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
            {ecosystemItems.map((item) => (
              <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <FeaturesSection />
      <PrivacySection />
      <TestimonialsSection />

      <section className="mx-auto w-full max-w-7xl px-6 pb-6 lg:px-8">
        <div className="animate-fade-up-delay grid gap-4 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {quickNav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="group rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
            >
              {item.label}
              <span className="ml-2 inline-block transition group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaSection />
    </main>
  )
}

export default HomePage
