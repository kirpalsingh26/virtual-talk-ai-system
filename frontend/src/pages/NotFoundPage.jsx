import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Features', to: '/features' },
  { label: 'Security', to: '/security' },
  { label: 'Download', to: '/download' },
  { label: 'Careers', to: '/careers' },
]

function NotFoundPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
        404
      </p>
      <h1 className="mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-2xl text-slate-600">
        The page you requested does not exist.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Back to home
        </Link>
        <Link
          to="/support"
          className="inline-flex rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700"
        >
          Go to support
        </Link>
      </div>

      <div className="animate-fade-up mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">
          You can continue browsing from popular pages: Features, Security,
          Download, and Careers.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {quickLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}

export default NotFoundPage
