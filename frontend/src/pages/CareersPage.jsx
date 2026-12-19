const roles = [
  { title: 'Frontend Engineer', skills: 'React, TypeScript, Performance' },
  { title: 'AI Engineer', skills: 'LLM Apps, Retrieval, Product AI' },
  { title: 'Product Designer', skills: 'UX Systems, Prototyping, Interaction' },
  { title: 'DevOps Engineer', skills: 'Cloud Infra, CI/CD, Monitoring' },
]

const benefits = ['Remote-first culture', 'Learning budget', 'Health coverage', 'Flexible time off']
const principles = [
  'Move with ownership',
  'Write for maintainability',
  'Obsess over user trust',
  'Ship and iterate fast',
]

function CareersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
        Company
      </p>
      <h1 className="mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">Careers</h1>
      <p className="mt-4 max-w-3xl text-slate-600">
        Build communication products that impact millions of people globally.
      </p>

      <section className="mt-10 grid gap-5 md:grid-cols-2">
        {roles.map((role) => (
          <article key={role.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-200">
            <h2 className="text-lg font-semibold text-slate-900">{role.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{role.skills}</p>
            <button className="mt-4 rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-600">
              Apply now
            </button>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-semibold text-slate-900">Hiring process</h2>
          <ol className="mt-4 space-y-2 text-sm text-slate-600">
            <li>1. Intro call with talent team</li>
            <li>2. Role-focused technical or portfolio round</li>
            <li>3. Product collaboration interview</li>
            <li>4. Final leadership conversation</li>
          </ol>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Benefits</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {benefits.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-semibold text-slate-900">How we work</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {principles.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Candidate tips</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>• Share impact-focused work examples</li>
            <li>• Explain trade-offs in past decisions</li>
            <li>• Show collaboration and ownership</li>
          </ul>
        </article>
      </section>
    </main>
  )
}

export default CareersPage
