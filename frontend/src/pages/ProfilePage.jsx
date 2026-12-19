import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoCreateOutline, IoMailOutline, IoPhonePortraitOutline } from 'react-icons/io5'
import ChatNavRail from '../components/chat/ChatNavRail'
import { getAuthToken, getUserProfile } from '../lib/api'

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  return `${parts[0]?.[0] || ''}${parts[1]?.[0] || ''}`.toUpperCase() || 'CV'
}

function ProfilePage() {
  const navigate = useNavigate()
  const profile = getUserProfile()

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
      return
    }
    if (!profile?.firstName || !profile?.lastName) {
      navigate('/profile-setup', { replace: true })
    }
  }, [navigate, profile])

  return (
    <main className="h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5] text-slate-900">
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1750px] overflow-hidden lg:grid-cols-[56px_1fr] lg:gap-3 lg:p-3">
        <ChatNavRail profile={profile} />

        <section className="min-h-0 rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Account</p>
              <h1 className="text-2xl font-bold text-slate-900">Profile</h1>
            </div>
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
            >
              <IoCreateOutline className="text-[16px]" />
              Edit profile
            </button>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[320px_1fr]">
            <article className="rounded-2xl border border-slate-200 bg-[#fff8ef] p-5">
              <div className="mx-auto h-24 w-24 overflow-hidden rounded-3xl border border-slate-200 bg-white">
                {profile?.profileImage ? (
                  <img src={profile.profileImage} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-500 to-emerald-500 text-2xl font-bold text-white">
                    {getInitials(`${profile?.firstName || ''} ${profile?.lastName || ''}`)}
                  </div>
                )}
              </div>
              <p className="mt-4 text-center text-lg font-semibold text-slate-900">
                {profile?.firstName} {profile?.lastName}
              </p>
              <p className="mt-1 text-center text-sm text-slate-500">Conversify User</p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Profile details</h2>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <IoMailOutline className="text-[18px] text-brand-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Display name</p>
                    <p className="text-sm font-semibold text-slate-900">{profile?.firstName} {profile?.lastName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <IoPhonePortraitOutline className="text-[18px] text-brand-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Account status</p>
                    <p className="text-sm font-semibold text-slate-900">Verified and active</p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </section>
    </main>
  )
}

export default ProfilePage
