const featureItems = [
  {
    title: 'End-to-end encrypted',
    text: 'Your personal messages and calls stay between you and the people you choose.',
    icon: '🔒',
  },
  {
    title: 'Seamless across devices',
    text: 'Start on your phone, continue on desktop, and stay synced in real-time.',
    icon: '⚡',
  },
  {
    title: 'Calls that feel natural',
    text: 'Crystal-clear voice and video calls for quick chats or long meetings.',
    icon: '📞',
  },
]

function FeaturesSection() {
  return (
    <section id="features" className="border-y border-slate-200 bg-white/70 py-16 md:py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
            Why teams choose Conversify
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
            Built for speed, reliability, and trust.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
        {featureItems.map((item) => (
          <article
            key={item.title}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"
          >
            <div className="mb-4 inline-grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-lg">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
          </article>
        ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
