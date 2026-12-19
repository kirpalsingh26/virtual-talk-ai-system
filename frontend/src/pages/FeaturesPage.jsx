import { Link } from 'react-router-dom'

const featureGroups = [
  {
    title: 'Messaging',
    items: ['Real-time chats', 'Read receipts', 'Media sharing', 'Pinned chats'],
    icon: '💬',
  },
  {
    title: 'Calling',
    items: ['HD voice calls', 'Group video', 'Call scheduling', 'Screen sharing'],
    icon: '📞',
  },
  {
    title: 'Collaboration',
    items: ['Shared spaces', 'File handoff', 'Threaded replies', 'Smart search'],
    icon: '🤝',
  },
]

const useCases = [
  'Customer support and live issue resolution',
  'Team standups and async collaboration',
  'Community groups and interest-based channels',
  'Family messaging with reliable media sharing',
]

const spotlight = [
  {
    title: 'Smart reply suggestions',
    text: 'Get contextual suggestions to answer faster during high-volume chats.',
  },
  {
    title: 'Priority inbox',
    text: 'Important contacts and mentions stay visible and actionable.',
  },
  {
    title: 'AI-assisted search',
    text: 'Find old messages, files, and links instantly with intent-based search.',
  },
]

const advancedCapabilities = [
  {
    title: 'Communities',
    tag: 'Scale',
    desc: 'Organize announcements and topic channels so large groups stay readable.',
    items: ['Announcement-only spaces', 'Role controls', 'Invite links'],
  },
  {
    title: 'Channels',
    tag: 'Broadcast',
    desc: 'Share updates to thousands of followers with moderation and content insights.',
    items: ['Scheduled posts', 'Analytics snapshots', 'Engagement filters'],
  },
  {
    title: 'Companion AI',
    tag: 'Assist',
    desc: 'Draft messages, summarize threads, and suggest smart follow-ups in context.',
    items: ['Thread summary', 'Tone rewriting', 'Auto action items'],
  },
]

const comparisonRows = [
  { category: 'Real-time messaging', baseline: 'Basic', vt: 'Advanced with AI assist' },
  { category: 'Group organization', baseline: 'Flat chats', vt: 'Communities + channels' },
  { category: 'Voice & video', baseline: 'Limited', vt: 'HD + screen share + scheduling' },
  { category: 'Business tooling', baseline: 'External tools', vt: 'Built-in workflows' },
]

function FeaturesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Product</p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">Advanced messaging features</h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              A WhatsApp-inspired experience with modern workflows for personal chats, teams, and business support.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Fast chats', 'HD calls', 'Communities', 'Channels', 'AI tools'].map((chip) => (
                <span key={chip} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <article className="rounded-2xl border border-slate-200 bg-[#fcf5eb] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Live preview</p>
            <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs text-slate-500">
                <span>Conversify Desktop</span>
                <span>Synced now</span>
              </div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="w-fit max-w-[85%] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700">
                  Campaign launch is ready ✅
                </div>
                <div className="ml-auto w-fit max-w-[85%] rounded-xl border border-emerald-200 bg-emerald-100 px-3 py-2 text-slate-800">
                  Great, sharing assets in channel.
                </div>
                <div className="w-fit max-w-[85%] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700">
                  AI summary generated for the thread.
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {featureGroups.map((group) => (
          <article
            key={group.title}
            className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-200"
          >
            <div className="mb-3 inline-grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-lg">
              {group.icon}
            </div>
            <h2 className="text-lg font-semibold text-slate-900">{group.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {group.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {advancedCapabilities.map((capability) => (
          <article key={capability.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">{capability.tag}</p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">{capability.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{capability.desc}</p>
            <ul className="mt-4 space-y-1 text-sm text-slate-600">
              {capability.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {spotlight.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Spotlight</p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Built for every workflow</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {useCases.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Why teams switch</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-100">
            <div className="grid grid-cols-3 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <p>Category</p>
              <p>Old stack</p>
              <p>Conversify</p>
            </div>
            {comparisonRows.map((row) => (
              <div key={row.category} className="grid grid-cols-3 border-t border-slate-100 px-4 py-2 text-sm text-slate-700">
                <p>{row.category}</p>
                <p>{row.baseline}</p>
                <p>{row.vt}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Integrations & ecosystem</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Connect Conversify with your workflow tools and bring notifications,
          approvals, and updates into one place.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {['Slack bridge', 'Calendar sync', 'Drive attachments', 'Webhook events', 'CRM notes'].map((item) => (
            <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
              {item}
            </span>
          ))}
        </div>
      </section>

      <Link
        to="/download"
        className="mt-10 inline-flex rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
      >
        Download app
      </Link>
    </main>
  )
}

export default FeaturesPage
