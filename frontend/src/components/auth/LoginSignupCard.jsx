import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5'
import { apiRequest, hasUserProfile, setAuthToken, setRefreshToken, setSessionUser } from '../../lib/api'

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase()
}

function isStrongPassword(value) {
  return /^(?=[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(String(value || ''))
}

function LoginSignupCard() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [step, setStep] = useState('form')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const title = useMemo(() => {
    if (step === 'otp') return 'Verify your email'
    return mode === 'login' ? 'Login to Conversify' : 'Create your account'
  }, [mode, step])

  const submitLogin = async (cleanEmail) => {
    const data = await apiRequest('/auth/email/login', {
      method: 'POST',
      body: JSON.stringify({
        email: cleanEmail,
        password,
      }),
    })

    setAuthToken(data.token)
    setRefreshToken(data.refreshToken)
    setSessionUser(data.user)
    navigate(hasUserProfile() ? '/chat' : '/profile-setup', { replace: true })
  }

  const submitSignup = async (cleanEmail) => {
    await apiRequest('/auth/email/send-signup-otp', {
      method: 'POST',
      body: JSON.stringify({
        fullName,
        email: cleanEmail,
        password,
      }),
    })

    setStep('otp')
    setOtpCode('')
    setSuccess(`OTP sent to ${cleanEmail}`)
  }

  const handleAuth = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    const cleanEmail = normalizeEmail(email)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Enter a valid email address.')
      return
    }

    if (mode === 'signup') {
      if (!fullName.trim()) {
        setError('Name is required.')
        return
      }

      if (!isStrongPassword(password)) {
        setError('Use a strong password: first letter capital, at least 8 chars, 1 lowercase, 1 number, 1 special character.')
        return
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.')
        return
      }
    }

    try {
      setLoading(true)
      if (mode === 'login') {
        await submitLogin(cleanEmail)
      } else {
        await submitSignup(cleanEmail)
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  const handleOtpVerify = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!/^\d{6}$/.test(otpCode)) {
      setError('Enter the 6-digit OTP sent to your email.')
      return
    }

    try {
      setLoading(true)
      const data = await apiRequest('/auth/email/verify-signup-otp', {
        method: 'POST',
        body: JSON.stringify({
          email: normalizeEmail(email),
          otpCode,
        }),
      })

      setAuthToken(data.token)
      setRefreshToken(data.refreshToken)
      setSessionUser(data.user)
      navigate(hasUserProfile() ? '/chat' : '/profile-setup', { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="animate-fade-up rounded-3xl border border-slate-200/90 bg-white/95 p-8 shadow-soft backdrop-blur">
      <p className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
        Welcome back
      </p>
      <h1 className="mt-4 text-3xl font-semibold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-600">
        {step === 'otp'
          ? 'We sent a one-time code to your email. Enter it below to complete signup.'
          : 'Secure email login with verified OTP for account creation.'}
      </p>

      {step !== 'otp' && (
        <div className="relative mt-5 grid grid-cols-2 rounded-2xl border border-slate-200 bg-slate-100/80 p-1">
          <span
            className={`pointer-events-none absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-sm transition-transform duration-300 ease-out ${
              mode === 'signup' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
            }`}
          />
          <button
            type="button"
            onClick={() => {
              setMode('login')
              setError('')
              setSuccess('')
            }}
            className={`relative z-10 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              mode === 'login' ? 'text-brand-700' : 'text-slate-500 hover:text-brand-700'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup')
              setError('')
              setSuccess('')
            }}
            className={`relative z-10 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              mode === 'signup' ? 'text-brand-700' : 'text-slate-500 hover:text-brand-700'
            }`}
          >
            Sign up
          </button>
        </div>
      )}

      {step === 'otp' ? (
        <form className="mt-5 space-y-4" onSubmit={handleOtpVerify}>
          <p className="rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-xs text-brand-800">
            OTP sent to {normalizeEmail(email)}
          </p>

          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Enter OTP
            <input
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              inputMode="numeric"
              placeholder="6-digit OTP"
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-center text-lg tracking-[0.35em] text-slate-700 outline-none placeholder:tracking-normal placeholder:text-slate-400 focus:border-brand-500"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
          >
            {loading ? 'Verifying...' : 'Verify & continue'}
          </button>

          <button
            type="button"
            onClick={async () => {
              setError('')
              setSuccess('')
              try {
                setLoading(true)
                await apiRequest('/auth/email/send-signup-otp', {
                  method: 'POST',
                  body: JSON.stringify({
                    fullName,
                    email: normalizeEmail(email),
                    password,
                  }),
                })
                setSuccess('OTP resent successfully.')
              } catch (requestError) {
                setError(requestError.message)
              } finally {
                setLoading(false)
              }
            }}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Resend OTP
          </button>

          <button
            type="button"
            onClick={() => {
              setStep('form')
              setOtpCode('')
              setError('')
              setSuccess('')
            }}
            className="w-full text-sm font-semibold text-slate-600 hover:text-brand-700"
          >
            Back
          </button>
        </form>
      ) : (
        <form className="mt-5 space-y-4" onSubmit={handleAuth}>
          {mode === 'signup' && (
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Full name
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                type="text"
                placeholder="Your full name"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
              />
            </label>
          )}

          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Email
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
            />
          </label>

          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Password
            <div className="relative mt-2">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-11 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-brand-700"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <IoEyeOffOutline className="text-[18px]" /> : <IoEyeOutline className="text-[18px]" />}
              </button>
            </div>
          </label>

          {mode === 'signup' && (
            <>
              <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-semibold normal-case tracking-normal text-slate-600">
                Strong password rules: first letter uppercase, minimum 8 characters, include lowercase, number and special character.
              </p>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Confirm password
                <div className="relative mt-2">
                  <input
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-11 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-brand-700"
                    title={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <IoEyeOffOutline className="text-[18px]" /> : <IoEyeOutline className="text-[18px]" />}
                  </button>
                </div>
              </label>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      )}

      {success && (
        <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</p>
      )}

      {error && (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
      )}

      <div className="mt-5 flex items-center justify-between text-sm">
        <Link to="/forgot-password" className="text-slate-600 hover:text-brand-700 hover:underline">
          Forgot password?
        </Link>
        <Link to="/support" className="text-slate-600 hover:text-brand-700 hover:underline">
          Need help?
        </Link>
      </div>
    </section>
  )
}

export default LoginSignupCard
