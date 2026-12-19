import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatNavRail from '../components/chat/ChatNavRail'
import { getAuthToken, getUserProfile } from '../lib/api'

function ReelsPage() {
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
    <main className="h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5]">
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1500px] lg:grid-cols-[56px_1fr] lg:gap-3 lg:p-3">
        <ChatNavRail profile={profile} />
        <section className="grid min-h-0 place-items-center rounded-3xl border border-slate-200 bg-black text-white shadow-sm">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Reels</h1>
            <p className="mt-2 text-sm text-slate-300">Short-video feed scaffold is ready. Connect /api/feed/explore videos next.</p>
          </div>
        </section>
      </section>
    </main>
  )
}

export default ReelsPage
