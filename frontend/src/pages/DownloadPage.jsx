import { Link } from 'react-router-dom'

const platforms = [
  { label: 'Android', route: '/download/android', note: 'Android 10+', icon: '🤖' },
  { label: 'iPhone', route: '/download/iphone', note: 'iOS 16+', icon: '🍎' },
  { label: 'Desktop', route: '/download/desktop', note: 'macOS / Windows', icon: '🖥️' },
]

const releaseChannels = [
  { title: 'Stable', desc: 'Best for most users. Fully tested and recommended.', chip: 'Default' },
  { title: 'Beta', desc: 'Early feature access for feedback and testing.', chip: 'Optional' },
  { title: 'Enterprise', desc: 'Managed rollout and policy controls for teams.', chip: 'Business' },
]

function DownloadPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Install</p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">Download Conversify</h1>
            <p className="mt-4 max-w-3xl text-slate-600">
              Install on phone and desktop, sync instantly, and keep chats connected across all devices.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Fast install', 'Cross-device sync', 'Auto updates', 'Secure setup'].map((chip) => (
                <span key={chip} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <article className="rounded-2xl border border-slate-200 bg-[#fcf5eb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Install flow</p>
            <ol className="mt-3 space-y-2 text-sm text-slate-700">
              <li className="rounded-xl border border-slate-200 bg-white px-3 py-2">1. Download app package</li>
              <li className="rounded-xl border border-slate-200 bg-white px-3 py-2">2. Verify phone with OTP</li>
              <li className="rounded-xl border border-slate-200 bg-white px-3 py-2">3. Sync contacts and chats</li>
            </ol>
          </article>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {platforms.map((platform) => (
          <Link
            key={platform.label}
            to={platform.route}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft"
          >
            <div className="inline-grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-xl">{platform.icon}</div>
            <h2 className="text-lg font-semibold text-slate-900">{platform.label}</h2>
            <p className="mt-2 text-sm text-slate-600">Open setup instructions</p>
            <p className="mt-2 text-xs uppercase tracking-wider text-slate-500">{platform.note}</p>
          </Link>
        ))}
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {releaseChannels.map((channel) => (
          <article key={channel.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="inline-flex rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-800">{channel.chip}</p>
            <h2 className="mt-3 text-lg font-semibold text-slate-900">{channel.title} channel</h2>
            <p className="mt-2 text-sm text-slate-600">{channel.desc}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
          <h2 className="text-2xl font-semibold text-slate-900">Release cadence</h2>
          <p className="mt-2 text-sm text-slate-600">
            Stable builds are released every two weeks, with urgent patches rolled out automatically.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Stable channel', 'Auto-update', 'Rollback ready', 'Security patches'].map((item) => (
              <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                {item}
              </span>
            ))}
          </div>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Average setup time</h2>
          <p className="mt-3 text-3xl font-bold text-brand-700">~2 mins</p>
          <p className="mt-2 text-sm text-slate-600">From install to first message.</p>
        </article>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-semibold text-slate-900">Before you install</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>• Keep your operating system updated for best security.</li>
            <li>• Use the same account on all devices to sync chats instantly.</li>
            <li>• Enable notifications and permissions after first launch.</li>
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Need help?</h2>
          <p className="mt-3 text-sm text-slate-600">
            If installation fails, visit support for guided troubleshooting.
          </p>
          <Link to="/support" className="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:underline">
            Go to support →
          </Link>
        </article>
      </section>
    </main>
  )
}

export default DownloadPage
