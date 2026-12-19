const testimonials = [
  {
    name: 'Priya S.',
    role: 'Product Manager',
    quote:
      'Conversify replaced three tools for our team. Communication is faster and cleaner now.',
  },
  {
    name: 'Daniel R.',
    role: 'Support Lead',
    quote:
      'The chat assistant helps users instantly, and our ticket volume dropped significantly.',
  },
  {
    name: 'Amina K.',
    role: 'Startup Founder',
    quote:
      'The UI is beautiful, but the reliability is what made us fully switch.',
  },
]

function TestimonialsSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
          Testimonials
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
          Loved by teams and communities.
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm leading-6 text-slate-600">“{item.quote}”</p>
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="font-semibold text-slate-900">{item.name}</p>
              <p className="text-xs uppercase tracking-wider text-slate-500">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsSection
