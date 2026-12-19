import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoPeopleOutline } from 'react-icons/io5'
import ChatNavRail from '../components/chat/ChatNavRail'
import { getAuthToken, getUserProfile } from '../lib/api'

const COMMUNITIES = [
  { id: 'cm1', name: 'PCTE B.Tech. 2022 Batch', members: 64, channels: 8 },
  { id: 'cm2', name: 'Conversify Builders', members: 210, channels: 14 },
  { id: 'cm3', name: 'Design Circle', members: 128, channels: 6 },
]

function CommunitiesPage() {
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
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Groups</p>
              <h1 className="text-2xl font-bold text-slate-900">Communities</h1>
            </div>
            <button className="rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-95">
              Create community
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {COMMUNITIES.map((community) => (
              <article key={community.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-emerald-500 text-white">
                    <IoPeopleOutline className="text-[22px]" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{community.name}</p>
                    <p className="text-xs text-slate-500">{community.members} members</p>
                  </div>
                </div>

                <p className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {community.channels} channels
                </p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  )
}

export default CommunitiesPage
