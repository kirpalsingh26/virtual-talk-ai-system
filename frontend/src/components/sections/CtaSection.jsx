function CtaSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-20 pt-10 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-brand-300/60 bg-gradient-to-r from-brand-500 to-emerald-500 px-8 py-10 text-white md:px-12 md:py-14">
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-black/10 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-white/40 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/90">
              Start now
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-4xl">
              Upgrade your conversations with a smarter, friendlier messaging
              experience.
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-white/90 md:text-base">
              Voice, video, collaboration, and live chat support — all in one
              beautiful platform.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              Create free account
            </button>
            <button className="rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
              Book a demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaSection
