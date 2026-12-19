import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cropper from 'react-easy-crop'
import ChatNavRail from '../components/chat/ChatNavRail'
import { getAuthToken, getUserProfile, setUserProfile } from '../lib/api'

const SETTINGS_KEY = 'vt_settings'
const AVATAR_SIZE = 512

const DEFAULT_SETTINGS = {
  readReceipts: true,
  lastSeen: true,
  autoDownloadMedia: false,
  desktopNotifications: true,
  enterToSend: true,
  compactMode: false,
}

function getInitials(firstName, lastName) {
  const first = (firstName || '').trim().charAt(0)
  const last = (lastName || '').trim().charAt(0)
  const initials = `${first}${last}`.toUpperCase()
  return initials || 'CV'
}

function getStoredSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function createImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener('load', () => resolve(image))
    image.addEventListener('error', (error) => reject(error))
    image.src = url
  })
}

async function getCroppedImage(src, cropPixels) {
  const image = await createImage(src)
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')

  if (!context) return src

  canvas.width = AVATAR_SIZE
  canvas.height = AVATAR_SIZE

  context.drawImage(
    image,
    cropPixels.x,
    cropPixels.y,
    cropPixels.width,
    cropPixels.height,
    0,
    0,
    AVATAR_SIZE,
    AVATAR_SIZE
  )

  return canvas.toDataURL('image/jpeg', 0.92)
}

function SettingsPage() {
  const navigate = useNavigate()
  const profile = getUserProfile()

  const [firstName, setFirstName] = useState(profile?.firstName || '')
  const [lastName, setLastName] = useState(profile?.lastName || '')
  const [profileImage, setProfileImage] = useState(profile?.profileImage || '')
  const [rawUploadImage, setRawUploadImage] = useState('')
  const [showImageEditor, setShowImageEditor] = useState(false)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(0.7)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [settings, setSettings] = useState(getStoredSettings)
  const [saved, setSaved] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
      return
    }

    if (!profile?.firstName || !profile?.lastName) {
      navigate('/profile-setup', { replace: true })
    }
  }, [navigate, profile])

  const initials = useMemo(() => getInitials(firstName, lastName), [firstName, lastName])

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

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
      const image = String(reader.result || '')
      setRawUploadImage(image)
      setShowImageEditor(true)
      setCrop({ x: 0, y: 0 })
      setZoom(0.7)
    }
    reader.readAsDataURL(file)
  }

  const applyCroppedAvatar = async () => {
    if (!rawUploadImage || !croppedAreaPixels) {
      setShowImageEditor(false)
      return
    }

    try {
      const cropped = await getCroppedImage(rawUploadImage, croppedAreaPixels)
      setProfileImage(cropped)
      setShowImageEditor(false)
      setRawUploadImage('')
      setError('')
    } catch {
      setError('Unable to process image. Please try another file.')
    }
  }

  const handleSave = () => {
    setUserProfile({
      ...profile,
      firstName: firstName.trim() || profile?.firstName || '',
      lastName: lastName.trim() || profile?.lastName || '',
      profileImage,
    })
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    setError('')
    setSaved('Settings saved successfully.')
    setTimeout(() => setSaved(''), 2000)
  }

  return (
    <main className="h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5]">
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1750px] overflow-hidden lg:grid-cols-[56px_1fr] lg:gap-3 lg:p-3">
        <ChatNavRail profile={profile} />

        <section className="min-h-0 overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#fcf5eb] px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Account</p>
            <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
          </div>
          <button
            type="button"
            onClick={() => navigate('/chat')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to chat
          </button>
        </div>

        <div className="grid gap-5 p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-5">
            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-slate-900">Profile details</h2>
              <p className="mt-1 text-sm text-slate-600">Update your visible name in chats and profile views.</p>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="h-12 w-12 rounded-full object-cover" />
                ) : (
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-brand-500 text-sm font-bold text-white">
                    {initials}
                  </div>
                )}

                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-700">Profile picture</p>
                  <p className="text-xs text-slate-500">Upload, then crop and set ratio before saving.</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    {profileImage && (
                      <button
                        type="button"
                        onClick={() => setProfileImage('')}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {error && <p className="mt-3 text-sm font-semibold text-rose-600">{error}</p>}

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-500"
                />
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-500"
                />
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-slate-900">Privacy</h2>
              <div className="mt-4 space-y-2">
                {[
                  { key: 'readReceipts', label: 'Read receipts', desc: 'Allow contacts to see message read status.' },
                  { key: 'lastSeen', label: 'Last seen & online', desc: 'Share your recent activity status.' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleSetting(item.key)}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-left hover:bg-slate-50"
                  >
                    <span>
                      <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </span>
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${settings[item.key] ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {settings[item.key] ? 'On' : 'Off'}
                    </span>
                  </button>
                ))}
              </div>
            </article>
          </section>

          <section className="space-y-5">
            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-slate-900">Chat experience</h2>
              <div className="mt-4 space-y-2">
                {[
                  { key: 'enterToSend', label: 'Enter key sends message' },
                  { key: 'compactMode', label: 'Compact message layout' },
                  { key: 'autoDownloadMedia', label: 'Auto-download media on Wi-Fi' },
                  { key: 'desktopNotifications', label: 'Desktop notifications' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleSetting(item.key)}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-left hover:bg-slate-50"
                  >
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${settings[item.key] ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {settings[item.key] ? 'On' : 'Off'}
                    </span>
                  </button>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-[#fcf5eb] p-5">
              <h2 className="text-lg font-semibold text-slate-900">Security tips</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Enable two-step verification for better account protection.</li>
                <li>• Review unknown linked devices regularly.</li>
                <li>• Never share OTP or backup codes with anyone.</li>
              </ul>
            </article>

            <button
              type="button"
              onClick={handleSave}
              className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
            >
              Save settings
            </button>

            {saved && <p className="text-center text-sm font-semibold text-emerald-700">{saved}</p>}
          </section>
        </div>
        </section>
      </section>

      {showImageEditor && rawUploadImage && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-5">
            <h3 className="text-lg font-semibold text-slate-900">Edit profile image</h3>
            <p className="mt-1 text-sm text-slate-500">Avatar will be saved as a square 1:1 image.</p>

            <div className="relative mt-4 h-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 shadow-inner">
              <Cropper
                image={rawUploadImage}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, areaPixels) => setCroppedAreaPixels(areaPixels)}
                objectFit="cover"
              />
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span>Zoom</span>
                <span>{zoom.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min={0.4}
                max={3.5}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span>More zoom out</span>
                <span>More zoom in</span>
              </div>
              <p className="mt-2 text-[11px] text-slate-500">Tip: drag image and adjust zoom so your face fits naturally in the frame.</p>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowImageEditor(false)
                  setRawUploadImage('')
                }}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyCroppedAvatar}
                className="rounded-lg bg-gradient-to-r from-brand-500 to-emerald-500 px-3 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default SettingsPage