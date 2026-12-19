import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest, hasUserProfile, setAuthToken, setSessionUser } from '../../lib/api'
import { getFirebaseAuth, getRecaptchaVerifier, resetRecaptcha } from '../../lib/firebase'
import { signInWithPhoneNumber } from 'firebase/auth'

const COUNTRY_OPTIONS = [
  { code: '+91', label: 'India', flag: '🇮🇳' },
  { code: '+1', label: 'United States', flag: '🇺🇸' },
  { code: '+44', label: 'United Kingdom', flag: '🇬🇧' },
  { code: '+61', label: 'Australia', flag: '🇦🇺' },
  { code: '+971', label: 'UAE', flag: '🇦🇪' },
  { code: '+81', label: 'Japan', flag: '🇯🇵' },
  { code: '+49', label: 'Germany', flag: '🇩🇪' },
  { code: '+33', label: 'France', flag: '🇫🇷' },
  { code: '+65', label: 'Singapore', flag: '🇸🇬' },
  { code: '+966', label: 'Saudi Arabia', flag: '🇸🇦' },
]

function PhoneOtpAuthCard() {
  const navigate = useNavigate()
  const [step, setStep] = useState('phone')
  const [countryCode, setCountryCode] = useState('+91')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [loading, setLoading] = useState(false)
  const [confirmationResult, setConfirmationResult] = useState(null)

  const content = {
    badge: 'Welcome back',
    title: 'Log in with phone',
    subtitle: 'Enter your phone number to receive a one-time verification code.',
    action: 'Send OTP',
  }

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft])

  useEffect(() => () => {
    resetRecaptcha()
  }, [])

  const sendOtp = async () => {
    setError('')
    const normalized = phone.replace(/\D/g, '')
    if (normalized.length < 8 || normalized.length > 14) {
      setError('Enter a valid phone number.')
      return
    }

    try {
      setLoading(true)
      const auth = getFirebaseAuth()
      const verifier = getRecaptchaVerifier()
      const fullPhone = `${countryCode}${normalized}`
      const confirmation = await signInWithPhoneNumber(auth, fullPhone, verifier)

      setPhone(normalized)
      setOtp('')
      setConfirmationResult(confirmation)
      setStep('otp')
      setSecondsLeft(30)
    } catch (requestError) {
      setError(requestError.message)
      await resetRecaptcha()
    } finally {
      setLoading(false)
    }
  }

  const verifyOtp = async () => {
    setError('')
    if (otp.length !== 6) {
      setError('Enter the 6-digit OTP.')
      return
    }

    if (!confirmationResult) {
      setError('Session expired. Please request OTP again.')
      setStep('phone')
      return
    }

    try {
      setLoading(true)
      const credential = await confirmationResult.confirm(otp)
      const firebaseIdToken = await credential.user.getIdToken()

      const data = await apiRequest('/auth/firebase-verify', {
        method: 'POST',
        body: JSON.stringify({
          idToken: firebaseIdToken,
          countryCode,
          phoneNumber: phone,
        }),
      })

      setAuthToken(data.token)
      setSessionUser(data.user)
      setStep('verified')
      setTimeout(() => navigate(hasUserProfile() ? '/chat' : '/profile-setup'), 900)
    } catch (requestError) {
      setError(requestError.message)
      if (/session|expired|invalid/i.test(String(requestError.message || ''))) {
        setStep('phone')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade-up rounded-3xl border border-slate-200/90 bg-white/95 p-8 shadow-soft backdrop-blur">
      <p className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
        {content.badge}
      </p>
      <h1 className="mt-4 text-3xl font-semibold text-slate-900">{content.title}</h1>
      <p className="mt-2 text-sm text-slate-600">{content.subtitle}</p>

      {step === 'phone' && (
        <div className="mt-6 space-y-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Phone number
            <div className="mt-2 flex gap-2">
              <div className="relative min-w-[160px]">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-3 py-2.5 pr-8 text-sm font-medium text-slate-700 outline-none focus:border-brand-500"
                >
                  {COUNTRY_OPTIONS.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.flag} {country.label} ({country.code})
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  ▼
                </span>
              </div>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                placeholder="9876543210"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
              />
            </div>
          </label>

          <button
            type="button"
            onClick={sendOtp}
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            {loading ? 'Sending...' : content.action}
          </button>
        </div>
      )}

      {step === 'otp' && (
        <div className="mt-6 space-y-4">
          <p className="rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-xs text-brand-800">
            OTP sent to {countryCode} {phone}
          </p>

          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Enter OTP
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              inputMode="numeric"
              placeholder="6-digit OTP"
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-center text-lg tracking-[0.35em] text-slate-700 outline-none placeholder:tracking-normal placeholder:text-slate-400 focus:border-brand-500"
            />
          </label>

          <button
            type="button"
            onClick={verifyOtp}
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>

          <div className="flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={sendOtp}
              disabled={secondsLeft > 0 || loading}
              className="font-semibold text-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : 'Resend OTP'}
            </button>
            <button
              type="button"
              onClick={() => setStep('phone')}
              className="text-slate-600 hover:text-brand-700"
            >
              Change number
            </button>
          </div>
        </div>
      )}

      {step === 'verified' && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm font-semibold text-emerald-700">Phone verified successfully ✅</p>
          <p className="mt-1 text-sm text-emerald-800">
            You are now authenticated with {countryCode} {phone}.
          </p>
        </div>
      )}

      {error && (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex items-center justify-between text-sm">
        <Link to="/support" className="text-slate-600 hover:text-brand-700 hover:underline">
          Need help?
        </Link>
      </div>

      <div id="firebase-recaptcha" />
    </div>
  )
}

export default PhoneOtpAuthCard
