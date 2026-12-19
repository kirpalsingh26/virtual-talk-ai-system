function PrivacySection() {
  return (
    <section id="privacy" className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 px-8 py-10 text-white md:px-12 md:py-14 lg:col-span-2">
          <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-brand-500/20 blur-3xl" />

          <h2 className="text-3xl font-semibold md:text-4xl">
            Built with privacy at the core.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            We use modern encryption and privacy controls to keep your
            conversations secure while giving you full control.
          </p>
          <button className="mt-8 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
            Learn about security
          </button>
        </div>

        <div className="space-y-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
              Security
            </p>
            <p className="mt-2 text-sm text-slate-600">
              End-to-end encrypted messages with zero third-party message access.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
              Compliance
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Built with global privacy standards and enterprise controls in mind.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
              Control
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Manage devices, revoke access, and fine-tune who can reach you.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default PrivacySection
