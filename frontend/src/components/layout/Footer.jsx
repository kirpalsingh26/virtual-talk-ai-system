import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer
      id="download"
      className="border-t border-slate-200 bg-white/80 py-12 text-sm text-slate-600"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 border-b border-slate-200 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xl font-semibold text-slate-900">Conversify</p>
            <p className="mt-3 text-sm text-slate-600">
              Smarter conversations for friends, teams, and communities.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Product</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/features" className="transition hover:text-brand-700">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/security" className="transition hover:text-brand-700">
                  Security
                </Link>
              </li>
              <li>
                <Link to="/download" className="transition hover:text-brand-700">
                  Download
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Company</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/about" className="transition hover:text-brand-700">
                  About
                </Link>
              </li>
              <li>
                <Link to="/support" className="transition hover:text-brand-700">
                  Support
                </Link>
              </li>
              <li>
                <Link to="/careers" className="transition hover:text-brand-700">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Platforms</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                to="/download/android"
                className="rounded-full border border-slate-200 px-3 py-1.5 transition hover:border-brand-300 hover:text-brand-700"
              >
                Android
              </Link>
              <Link
                to="/download/iphone"
                className="rounded-full border border-slate-200 px-3 py-1.5 transition hover:border-brand-300 hover:text-brand-700"
              >
                iPhone
              </Link>
              <Link
                to="/download/desktop"
                className="rounded-full border border-slate-200 px-3 py-1.5 transition hover:border-brand-300 hover:text-brand-700"
              >
                Desktop
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Conversify. All rights reserved.</p>
          <p className="text-xs uppercase tracking-wider text-slate-500">
            Made with care for better communication
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
