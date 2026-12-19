const stats = [
  { label: 'Monthly active users', value: '12M+' },
  { label: 'Messages delivered daily', value: '450M' },
  { label: 'Average response time', value: '< 1s' },
  { label: 'Countries reached', value: '180+' },
]

function StatsSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-4 lg:px-8">
      <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-soft sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
        {stats.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-slate-100 bg-white px-4 py-5 text-center"
          >
            <p className="text-2xl font-bold text-slate-900">{item.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
              {item.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default StatsSection
