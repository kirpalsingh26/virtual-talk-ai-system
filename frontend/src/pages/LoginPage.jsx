import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LoginSignupCard from '../components/auth/LoginSignupCard'
import {
  apiAuthedRequest,
  clearAuthToken,
  clearSessionUser,
  getAuthToken,
  hasUserProfile,
  setSessionUser,
} from '../lib/api'

function LoginPage() {
  const navigate = useNavigate()
  const [checkingSession, setCheckingSession] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function checkSession() {
      const token = getAuthToken()
      if (!token) {
        if (isMounted) setCheckingSession(false)
        return
      }

      try {
        const data = await apiAuthedRequest('/auth/me')
        setSessionUser(data.user)
        if (isMounted) {
          navigate(hasUserProfile() ? '/chat' : '/profile-setup', { replace: true })
        }
      } catch {
        clearAuthToken()
        clearSessionUser()
        if (isMounted) setCheckingSession(false)
      }
    }

    checkSession()

    return () => {
      isMounted = false
    }
  }, [navigate])

  if (checkingSession) {
    return (
      <main className="mx-auto flex w-full max-w-6xl items-center justify-center px-6 py-20 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-medium text-slate-600 shadow-soft">
          Checking secure session...
        </div>
      </main>
    )
  }

  return (
    <main className="relative mx-auto w-full max-w-6xl overflow-hidden px-6 py-16 lg:px-8">
      <div className="pointer-events-none absolute -left-16 top-24 h-48 w-48 rounded-full bg-brand-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-8 h-52 w-52 rounded-full bg-emerald-200/60 blur-3xl" />

      <div className="grid gap-6 lg:grid-cols-2">
        <LoginSignupCard />

        <aside className="animate-fade-up-delay relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-soft">
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-200/70 blur-2xl" />
          <h2 className="text-2xl font-semibold text-slate-900">Secure access, every time.</h2>
          <p className="mt-2 text-sm text-slate-600">
            Built for trust with modern account protection and proactive alerts.
          </p>

          <div className="mt-5 space-y-3">
            {[
              ['Encrypted sessions', 'All auth sessions are encrypted end-to-end.'],
              ['Device activity', 'Review and remove unknown device access quickly.'],
              ['Suspicious login alerts', 'Get notified instantly on risky sign-ins.'],
            ].map(([title, desc]) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">{title}</p>
                <p className="mt-1 text-xs text-slate-600">{desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {['2FA Ready', 'Risk Alerts', 'Trusted Devices', 'Auto Lock'].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
              >
                {item}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </main>
  )
}

export default LoginPage
