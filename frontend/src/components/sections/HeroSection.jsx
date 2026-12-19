import SupportChatCard from '../chat/SupportChatCard'

function HeroSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 pb-14 pt-12 md:pt-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-800">
          <span className="h-2 w-2 rounded-full bg-brand-500" />
          Private • Fast • Real-time
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
          Connect with anyone,
          <span className="block bg-gradient-to-r from-brand-600 to-emerald-500 bg-clip-text text-transparent">
            from anywhere.
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base text-slate-700 md:text-lg">
          Chat, call, and collaborate with your team or loved ones using an
          experience inspired by modern messaging apps.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <button className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-600 hover:shadow-lg">
            Start Messaging
          </button>
          <button className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700">
            Watch Demo
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="text-brand-600">●</span>
            End-to-end encrypted
          </div>
          <div className="flex items-center gap-2">
            <span className="text-brand-600">●</span>
            99.99% uptime
          </div>
          <div className="flex items-center gap-2">
            <span className="text-brand-600">●</span>
            Instant sync
          </div>
        </div>
      </div>

      <SupportChatCard />
    </section>
  )
}

export default HeroSection
