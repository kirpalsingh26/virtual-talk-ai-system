import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IoAddCircleOutline,
  IoCheckmarkCircleOutline,
  IoEyeOutline,
  IoImagesOutline,
  IoTimeOutline,
} from 'react-icons/io5'
import ChatNavRail from '../components/chat/ChatNavRail'
import { getAuthToken, getUserProfile } from '../lib/api'

const STATUS_FEED = [
  { id: 's1', name: 'Aman', time: '5m ago', views: 22, color: 'from-amber-400 to-orange-500' },
  { id: 's2', name: 'Ritika', time: '20m ago', views: 48, color: 'from-violet-500 to-fuchsia-500' },
  { id: 's3', name: 'Team Updates', time: '1h ago', views: 131, color: 'from-emerald-400 to-teal-500' },
]

const VIEWED_STATUS = [
  { id: 'v1', name: 'Ansh', time: '2h ago', views: 9, color: 'from-slate-400 to-slate-500' },
  { id: 'v2', name: 'Office Group', time: '3h ago', views: 27, color: 'from-zinc-400 to-zinc-500' },
]

function StatusPage() {
  const navigate = useNavigate()
  const profile = getUserProfile()
  const [activeTab, setActiveTab] = useState('recent')

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
      return
    }
    if (!profile?.firstName || !profile?.lastName) {
      navigate('/profile-setup', { replace: true })
    }
  }, [navigate, profile])

  const visibleFeed = useMemo(() => {
    if (activeTab === 'viewed') return VIEWED_STATUS
    return STATUS_FEED
  }, [activeTab])

  const totalViews = useMemo(
    () => STATUS_FEED.reduce((total, item) => total + item.views, 0),
    []
  )

  return (
    <main className="h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5] text-slate-900">
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1750px] overflow-hidden lg:grid-cols-[56px_1fr] lg:gap-3 lg:p-3">
        <ChatNavRail profile={profile} />

        <section className="min-h-0 overflow-y-auto rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Stories</p>
              <h1 className="text-2xl font-bold text-slate-900">Status</h1>
              <p className="mt-1 text-sm text-slate-500">Share updates and watch your recent views in real time.</p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-95">
              <IoAddCircleOutline className="text-[18px]" />
              Add status
            </button>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
            <div className="space-y-4">
              <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">My status</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-500 text-sm font-bold text-white shadow-sm">
                      {(profile?.firstName?.[0] || 'V').toUpperCase()}
                      {(profile?.lastName?.[0] || 'T').toUpperCase()}
                      <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-white text-brand-700 shadow">
                        <IoAddCircleOutline className="text-[14px]" />
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{profile?.firstName} {profile?.lastName}</p>
                      <p className="inline-flex items-center gap-1 text-xs text-slate-500"><IoTimeOutline className="text-[14px]" />Last updated 2h ago</p>
                    </div>
                  </div>
                  <button className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                    Manage
                  </button>
                </div>
              </section>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('recent')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      activeTab === 'recent' ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Recent
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('viewed')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      activeTab === 'viewed' ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Viewed
                  </button>
                </div>
                <p className="text-xs text-slate-500">{visibleFeed.length} stories</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleFeed.map((item) => (
                  <article key={item.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow">
                    <div className="relative p-3 pb-0">
                      <div className="absolute left-3 top-3 h-10 w-10 rounded-full border-2 border-white/70 shadow">
                        <div className={`h-full w-full rounded-full bg-gradient-to-br ${item.color}`} />
                      </div>
                      <div className={`h-36 rounded-xl bg-gradient-to-br ${item.color}`} />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.time}</p>
                      </div>
                      <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                        <IoEyeOutline className="text-[14px]" />
                        {item.views} views
                      </p>
                      <button className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 group-hover:border-brand-200 group-hover:text-brand-700">
                        View status
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="space-y-3">
              <article className="rounded-2xl border border-slate-200 bg-[#fff8ef] p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Insights</h3>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
                    <p className="text-slate-600">Total views</p>
                    <p className="font-semibold text-slate-900">{totalViews}</p>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
                    <p className="text-slate-600">Media posts</p>
                    <p className="inline-flex items-center gap-1 font-semibold text-slate-900"><IoImagesOutline className="text-[14px]" />6</p>
                  </div>
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Tips</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li className="inline-flex items-start gap-2"><IoCheckmarkCircleOutline className="mt-0.5 text-emerald-600" />Post in portrait format for best quality.</li>
                  <li className="inline-flex items-start gap-2"><IoCheckmarkCircleOutline className="mt-0.5 text-emerald-600" />Keep status under 15s for more views.</li>
                </ul>
              </article>
            </aside>
          </div>
        </section>
      </section>
    </main>
  )
}

export default StatusPage
