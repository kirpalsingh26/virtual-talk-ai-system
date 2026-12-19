import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getAuthToken,
  getUserProfile,
  setUserProfile,
} from '../lib/api'

function getInitials(firstName, lastName) {
  const first = (firstName || '').trim().charAt(0)
  const last = (lastName || '').trim().charAt(0)
  const initials = `${first}${last}`.toUpperCase()
  return initials || 'CV'
}

function capitalizeFirstLetter(value) {
  if (!value) return ''
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function ProfileSetupPage() {
  const navigate = useNavigate()
  const existingProfile = getUserProfile()

  const [firstName, setFirstName] = useState(existingProfile?.firstName || '')
  const [lastName, setLastName] = useState(existingProfile?.lastName || '')
  const [profileImage, setProfileImage] = useState(existingProfile?.profileImage || '')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
    }
  }, [navigate])

  const initials = useMemo(() => getInitials(firstName, lastName), [firstName, lastName])

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.')
      return
    }

    setError('')
    const reader = new FileReader()
    reader.onload = () => {
      setProfileImage(String(reader.result || ''))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanFirstName = capitalizeFirstLetter(firstName.trim())
    const cleanLastName = capitalizeFirstLetter(lastName.trim())

    if (!cleanFirstName || !cleanLastName) {
      setError('First name and last name are required.')
      return
    }

    setUserProfile({
      firstName: cleanFirstName,
      lastName: cleanLastName,
      profileImage,
    })

    navigate('/chat', { replace: true })
  }

  return (
    <main className="relative mx-auto w-full max-w-4xl overflow-hidden px-6 py-16 lg:px-8">
      <div className="pointer-events-none absolute -left-16 top-16 h-48 w-48 rounded-full bg-brand-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-12 h-52 w-52 rounded-full bg-emerald-200/60 blur-3xl" />

      <div className="animate-fade-up mx-auto max-w-2xl rounded-3xl border border-slate-200/90 bg-white/95 p-8 shadow-soft backdrop-blur">
        <p className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          Basic profile setup
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900">Complete your profile</h1>
        <p className="mt-2 text-sm text-slate-600">
          Add your name and optional photo. If no photo is uploaded, we show your initials as avatar.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile preview"
                className="h-14 w-14 rounded-full border border-slate-200 object-cover"
              />
            ) : (
              <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-lg font-bold text-white">
                {initials}
              </div>
            )}

            <label className="text-sm font-semibold text-slate-700">
              Upload profile image
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-2 block text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-500 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              First name
              <input
                value={firstName}
                onChange={(e) => setFirstName(capitalizeFirstLetter(e.target.value))}
                type="text"
                placeholder="First name"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
              />
            </label>

            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Last name
              <input
                value={lastName}
                onChange={(e) => setLastName(capitalizeFirstLetter(e.target.value))}
                type="text"
                placeholder="Last name"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
              />
            </label>
          </div>

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            Save profile
          </button>
        </form>
      </div>
    </main>
  )
}

export default ProfileSetupPage
