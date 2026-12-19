import { Link, useParams } from 'react-router-dom'

const platformMap = {
  android: {
    title: 'Android',
    steps: ['Open Google Play Store', 'Search for Conversify', 'Tap Install and open app'],
    requirements: ['Android 10 or above', 'At least 200MB free space'],
  },
  iphone: {
    title: 'iPhone',
    steps: ['Open App Store', 'Search for Conversify', 'Tap Get and launch app'],
    requirements: ['iOS 16 or above', 'Apple ID signed in'],
  },
  desktop: {
    title: 'Desktop',
    steps: ['Download installer package', 'Run setup wizard', 'Sign in and sync your chats'],
    requirements: ['macOS 12+ or Windows 10+', 'Stable internet connection'],
  },
}

function PlatformDownloadPage() {
  const { platform } = useParams()
  const config = platformMap[platform]

  if (!config) {
    return (
      <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="text-3xl font-semibold text-slate-900">Platform not found</h1>
        <Link to="/download" className="mt-5 inline-flex text-brand-700 hover:underline">
          Back to downloads
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Download</p>
      <h1 className="mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">
        Install on {config.title}
      </h1>

      <ol className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {config.steps.map((step, index) => (
          <li key={step} className="text-sm text-slate-700">
            <span className="mr-2 font-semibold text-brand-700">{index + 1}.</span>
            {step}
          </li>
        ))}
      </ol>

      <section className="mt-6 grid gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Requirements</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {config.requirements.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">After installation</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>• Sign in with your existing account.</li>
            <li>• Enable notification and media permissions.</li>
            <li>• Verify sync by sending a test message.</li>
          </ul>
        </article>
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-semibold text-slate-900">Common troubleshooting</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>• Restart the installer if setup hangs for more than 60 seconds.</li>
            <li>• Check storage permissions when media access fails.</li>
            <li>• Re-sign in if initial sync does not begin automatically.</li>
          </ul>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Verification</h2>
          <p className="mt-2 text-sm text-slate-600">Confirm your setup is complete:</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>• Account signed in</li>
            <li>• Notifications enabled</li>
            <li>• Test message delivered</li>
          </ul>
        </article>
      </section>

      <Link
        to="/download"
        className="mt-6 inline-flex rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700"
      >
        Back to all platforms
      </Link>
    </main>
  )
}

export default PlatformDownloadPage
