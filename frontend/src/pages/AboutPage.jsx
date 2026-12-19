import { Link } from 'react-router-dom'

const values = [
  {
    title: 'Human-first design',
    text: 'We design for clarity, speed, and emotional comfort in every conversation.',
  },
  {
    title: 'Privacy by default',
    text: 'Security is not an add-on. It is built into every message, call, and workflow.',
  },
  {
    title: 'Reliable at scale',
    text: 'From startups to enterprises, we optimize for performance under real-world load.',
  },
]

const milestones = [
  { year: '2022', detail: 'Conversify launched private beta with team messaging.' },
  { year: '2023', detail: 'Introduced group calling and cross-device sync.' },
  { year: '2024', detail: 'Released AI chat companion and enterprise controls.' },
  { year: '2026', detail: 'Serving millions of monthly active users globally.' },
]

const teamHighlights = [
  { name: 'Product + Design', info: 'Crafting delightful communication experiences.' },
  { name: 'Engineering', info: 'Building scalable real-time infrastructure.' },
  { name: 'Trust & Safety', info: 'Protecting users and ensuring healthy interactions.' },
]

function AboutPage() {
  return (
    <main className="relative mx-auto w-full max-w-7xl overflow-hidden px-6 py-20 lg:px-8">
      <div className="pointer-events-none absolute left-0 top-40 -z-10 h-56 w-56 rounded-full bg-brand-200/40 blur-3xl" />

      <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
        Company
      </p>
      <h1 className="animate-fade-up mt-2 text-4xl font-semibold text-slate-900 md:text-5xl">
        About Conversify
      </h1>
      <p className="animate-fade-up-delay mt-4 max-w-3xl text-slate-600">
        We are building the most trusted communication platform for friends,
        families, and teams. Our goal is simple: make every conversation feel
        natural, private, and effortless.
      </p>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {values.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"
          >
            <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {teamHighlights.map((item) => (
          <article
            key={item.name}
            className="animate-fade-up rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Team</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{item.name}</p>
            <p className="mt-2 text-sm text-slate-600">{item.info}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Our journey</h2>
        <div className="mt-6 space-y-4">
          {milestones.map((item) => (
            <div key={item.year} className="flex gap-4 border-b border-slate-100 pb-4 last:border-b-0">
              <p className="min-w-16 text-sm font-semibold text-brand-700">{item.year}</p>
              <p className="text-sm text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="animate-soft-float mt-10 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-10 text-white">
        <h2 className="text-2xl font-semibold">Join us in shaping better communication.</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-200">
          We are hiring builders who care about quality, trust, and user impact.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/careers"
            className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Explore careers
          </Link>
          <Link
            to="/support"
            className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact support
          </Link>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
