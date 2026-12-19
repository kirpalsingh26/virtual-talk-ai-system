import { useState } from 'react'
import { Link } from 'react-router-dom'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleRecovery = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const cleanEmail = String(email || '').trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Enter a valid email address.')
      return
    }

    setSuccess(`Password reset link sent to ${cleanEmail}.`)
  }

  return (
    <main className="relative mx-auto w-full max-w-4xl overflow-hidden px-6 py-16 lg:px-8">
      <div className="pointer-events-none absolute -left-16 top-16 h-48 w-48 rounded-full bg-brand-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-12 h-52 w-52 rounded-full bg-emerald-200/60 blur-3xl" />

      <div className="animate-fade-up mx-auto max-w-2xl rounded-3xl border border-slate-200/90 bg-white/95 p-8 shadow-soft backdrop-blur">
        <p className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          Account recovery
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900">Forgot password</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter your account email and we will send a password reset link.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleRecovery}>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            Send reset link
          </button>

          {success && (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {success}
            </p>
          )}

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          )}
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          <Link
            to="/login"
            className="rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700"
          >
            Back to login
          </Link>
          <Link to="/support" className="font-semibold text-brand-700 hover:underline">
            Need help from support?
          </Link>
        </div>
      </div>
    </main>
  )
}

export default ForgotPasswordPage
