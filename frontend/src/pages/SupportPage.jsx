import { Link } from 'react-router-dom'

const supportCategories = [
  {
    title: 'Account access',
    desc: 'Login issues, password resets, account verification, and recovery.',
  },
  {
    title: 'Billing & subscriptions',
    desc: 'Payment failures, receipts, renewal settings, and plan upgrades.',
  },
  {
    title: 'Calls & media',
    desc: 'Audio/video quality, permissions, notifications, and device setup.',
  },
]

const faqs = [
  {
    q: 'I forgot my password. What should I do?',
    a: 'Go to Login → Forgot password, then use the reset link sent to your email.',
  },
  {
    q: 'Why is my call quality poor?',
    a: 'Check internet stability, switch networks, and ensure mic/camera permissions are enabled.',
  },
  {
    q: 'I was charged but premium is not active.',
    a: 'Most payment sync issues resolve automatically within 24 hours.',
  },
]

const priorityMatrix = [
  { level: 'Critical', response: 'Under 30 minutes', color: 'bg-rose-100 text-rose-700' },
  { level: 'High', response: 'Under 2 hours', color: 'bg-amber-100 text-amber-700' },
  { level: 'Normal', response: 'Within 24 hours', color: 'bg-emerald-100 text-emerald-700' },
]

function SupportPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Help center</p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">Support</h1>
            <p className="mt-4 max-w-3xl text-slate-600">
              Fast issue resolution with guided troubleshooting, ticketing, and assisted chat workflows.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Ticket routing', 'Live diagnostics', 'Priority response', '24/7 monitoring'].map((chip) => (
                <span key={chip} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <article className="rounded-2xl border border-slate-200 bg-[#fcf5eb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Quick actions</p>
            <div className="mt-3 space-y-2 text-sm">
              <button type="button" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left font-semibold text-slate-700 hover:bg-slate-50">
                Check account verification status
              </button>
              <button type="button" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left font-semibold text-slate-700 hover:bg-slate-50">
                Run call quality test
              </button>
              <button type="button" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left font-semibold text-slate-700 hover:bg-slate-50">
                Export recent app logs
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {supportCategories.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200"
          >
            <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-3 text-sm text-slate-600">{item.desc}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-semibold text-slate-900">Open a support ticket</h2>
          <p className="mt-2 text-sm text-slate-600">
            Share details below and our team will route your issue to the right specialist.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              placeholder="Your email"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
            <input
              placeholder="Issue title"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
            <textarea
              placeholder="Describe your issue in detail"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-500 sm:col-span-2"
              rows={4}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Account', 'Billing', 'Calls', 'Business', 'Security'].map((tag) => (
              <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
                {tag}
              </span>
            ))}
          </div>
          <button className="mt-4 rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">
            Submit ticket
          </button>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Response priorities</h2>
          <div className="mt-4 space-y-2">
            {priorityMatrix.map((item) => (
              <div key={item.level} className="rounded-xl border border-slate-100 px-3 py-2">
                <p className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${item.color}`}>
                  {item.level}
                </p>
                <p className="mt-1 text-sm text-slate-600">{item.response}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-semibold text-slate-900">Frequently asked questions</h2>
          <div className="mt-6 space-y-4">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">{item.q}</p>
                <p className="mt-2 text-sm text-slate-600">{item.a}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Chat with Ava</p>
            <p className="mt-2 text-sm text-slate-600">
              Get instant step-by-step help directly from the home page assistant.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Email support</p>
            <p className="mt-2 text-sm text-slate-600">support@conversify.app</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Status page</p>
            <p className="mt-2 text-sm text-slate-600">Check real-time uptime and incidents.</p>
            <Link to="/security" className="mt-3 inline-flex text-sm font-semibold text-brand-700 hover:underline">
              View security & status →
            </Link>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Quick diagnostics</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li>• Verify internet stability</li>
              <li>• Update app/browser</li>
              <li>• Re-login and retry</li>
            </ul>
          </article>
        </aside>
      </section>

      <section className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Service status timeline</h2>
        <p className="mt-2 text-sm text-slate-600">Track platform health and incident milestones in one place.</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[
            { label: '09:30', text: 'Voice degradation detected' },
            { label: '09:42', text: 'Mitigation deployed' },
            { label: '10:05', text: 'Service restored' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default SupportPage
