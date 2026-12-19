function SecurityPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Trust</p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">Security & Privacy</h1>
            <p className="mt-4 max-w-3xl text-slate-600">
              WhatsApp-style privacy baseline with advanced protection for devices, identities, and conversations.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['End-to-end mindset', 'Session controls', 'Risk alerts', 'Continuous monitoring'].map((chip) => (
                <span key={chip} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <article className="rounded-2xl border border-slate-200 bg-[#fcf5eb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Account shield</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-sm font-semibold text-slate-900">Unknown login blocked</p>
                <p className="mt-1 text-xs text-slate-600">Lahore, PK · 2 mins ago · Action required</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-sm font-semibold text-slate-900">2-step verification active</p>
                <p className="mt-1 text-xs text-slate-600">Recovery email verified</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">End-to-end encryption</h2>
          <p className="mt-3 text-sm text-slate-600">
            Messages and calls are encrypted in transit and protected from unauthorized access.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Device management</h2>
          <p className="mt-3 text-sm text-slate-600">
            Manage active sessions and instantly revoke unknown devices from your account.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Access controls</h2>
          <p className="mt-3 text-sm text-slate-600">
            Configure permissions, blocked contacts, and privacy settings for safer communication.
          </p>
        </article>
      </section>

      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: '99.99%', label: 'Service uptime' },
          { value: '<2 min', label: 'Threat detection avg' },
          { value: '24/7', label: 'Security monitoring' },
          { value: '0', label: 'Data resale policy' },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white px-5 py-6 text-center shadow-sm"
          >
            <p className="text-2xl font-bold text-slate-900">{item.value}</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">{item.label}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-semibold text-slate-900">Security architecture</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>• Encrypted transport and secure session rotation</li>
            <li>• Strict role-based access for internal tooling</li>
            <li>• Continuous threat monitoring and anomaly detection</li>
            <li>• Regular audits, patching, and resilience testing</li>
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Compliance & controls</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {['GDPR-ready', 'SOC 2 aligned', 'ISO-focused', 'Data controls'].map((badge) => (
              <span
                key={badge}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
              >
                {badge}
              </span>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-600">
            Privacy checkup wizard lets users review profile visibility, session activity, and contact permissions in one flow.
          </div>
        </article>
      </section>

      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Incident response</h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-600">
          Our on-call security team investigates suspicious activity 24/7. If an
          issue impacts users, we publish updates quickly with transparent
          remediation timelines.
        </p>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {['Detect', 'Contain', 'Resolve'].map((step, idx) => (
            <div key={step} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Step {idx + 1}</p>
              <p className="mt-1 font-semibold text-slate-900">{step}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-100">
          <div className="grid grid-cols-3 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <p>Layer</p>
            <p>Coverage</p>
            <p>Update window</p>
          </div>
          <div className="grid grid-cols-3 border-t border-slate-100 px-4 py-2 text-sm text-slate-700">
            <p>App clients</p>
            <p>Mobile + Web + Desktop</p>
            <p>&lt; 14 days</p>
          </div>
          <div className="grid grid-cols-3 border-t border-slate-100 px-4 py-2 text-sm text-slate-700">
            <p>Transport</p>
            <p>Encrypted channels</p>
            <p>Continuous</p>
          </div>
          <div className="grid grid-cols-3 border-t border-slate-100 px-4 py-2 text-sm text-slate-700">
            <p>Account defense</p>
            <p>Risk + anomaly detection</p>
            <p>24/7</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default SecurityPage
