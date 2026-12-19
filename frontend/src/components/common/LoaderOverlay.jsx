function LoaderOverlay({ isLoading, progress }) {
  return (
    <div
      className={`fixed inset-0 z-50 grid place-items-center overflow-hidden bg-[#fcf5eb] px-6 transition-all duration-700 ${
        isLoading
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-4 opacity-0'
      }`}
    >
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-emerald-200/70 blur-3xl" />

      <div className="relative w-full max-w-md rounded-[2rem] border border-slate-200/90 bg-white/90 p-8 text-slate-900 shadow-soft backdrop-blur-xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-500 text-lg font-semibold text-white shadow-sm">
            ✓
          </span>
          <p className="text-lg font-semibold tracking-wide text-slate-900">
            Conversify
          </p>
        </div>

        <div className="mb-6 flex items-end gap-2 leading-none">
          <span className="text-7xl font-semibold tracking-tight text-slate-900 md:text-8xl">
            {progress}%
          </span>
          <span className="pb-3 text-sm font-medium uppercase tracking-[0.22em] text-brand-700/80">
            loading
          </span>
        </div>

        <div className="mb-4 h-px w-full bg-gradient-to-r from-transparent via-brand-400/70 to-transparent" />

        <p className="text-sm text-slate-600">
          Preparing your secure messaging experience...
        </p>

        <div className="mt-5 flex items-center gap-2">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-500" />
          <span
            className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-400"
            style={{ animationDelay: '120ms' }}
          />
          <span
            className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-300"
            style={{ animationDelay: '240ms' }}
          />
        </div>
      </div>
    </div>
  )
}

export default LoaderOverlay
