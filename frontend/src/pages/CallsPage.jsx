import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoCallOutline, IoChatbubbleEllipsesOutline, IoTimeOutline, IoVideocamOutline } from 'react-icons/io5'
import ChatNavRail from '../components/chat/ChatNavRail'
import { getAuthToken, getUserProfile } from '../lib/api'

const RECENT_CALLS = [
  { id: 'c1', name: 'Manveer Leet Gne', time: 'Today, 10:24 AM', type: 'audio', incoming: false, duration: '12m 08s' },
  { id: 'c2', name: 'Papa Ji', time: 'Today, 8:51 AM', type: 'video', incoming: true, duration: '04m 15s' },
  { id: 'c3', name: 'PCTE B.Tech. 2022 Batch', time: 'Yesterday', type: 'audio', incoming: true, duration: 'Missed' },
]

const CALL_STATS = [
  { id: 'st1', label: 'Total calls', value: '128', icon: IoCallOutline },
  { id: 'st2', label: 'Video calls', value: '46', icon: IoVideocamOutline },
  { id: 'st3', label: 'Avg duration', value: '06m 12s', icon: IoTimeOutline },
]

function CallsPage() {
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

        <section className="min-h-0 overflow-y-auto rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">Communication</p>
              <h1 className="text-2xl font-bold text-slate-900">Calls</h1>
              <p className="mt-1 text-sm text-slate-500">Recent activity and one-tap calling actions.</p>
            </div>
            <button className="rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-95">
              Start new call
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {CALL_STATS.map((stat) => {
              const Icon = stat.icon
              return (
                <article key={stat.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{stat.label}</p>
                    <Icon className="text-[18px] text-brand-700" />
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-900">{stat.value}</p>
                </article>
              )
            })}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="space-y-3">
              {RECENT_CALLS.map((call) => (
                <article key={call.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-emerald-500 text-white">
                      {call.type === 'video' ? <IoVideocamOutline className="text-[22px]" /> : <IoCallOutline className="text-[22px]" />}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{call.name}</p>
                      <p className="text-xs text-slate-500">{call.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className={`text-xs font-semibold ${call.incoming ? 'text-brand-700' : 'text-emerald-700'}`}>
                        {call.incoming ? 'Incoming' : 'Outgoing'}
                      </p>
                      <p className="text-xs text-slate-500">{call.duration}</p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                        title={`Call ${call.name}`}
                      >
                        <IoCallOutline className="text-[18px]" />
                      </button>
                      <button
                        type="button"
                        className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                        title={`Video call ${call.name}`}
                      >
                        <IoVideocamOutline className="text-[18px]" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="space-y-3">
              <article className="rounded-2xl border border-slate-200 bg-[#fff8ef] p-4">
                <h2 className="text-lg font-semibold text-slate-900">Call quality tips</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Use stable Wi-Fi for HD audio/video.</li>
                  <li>• Connect headphones to reduce echo.</li>
                  <li>• Switch to audio if bandwidth is low.</li>
                </ul>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Quick follow-up</h3>
                <button className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                  <IoChatbubbleEllipsesOutline className="text-[16px]" />
                  Send message after call
                </button>
              </article>
            </aside>
          </div>
        </section>
      </section>
    </main>
  )
}

export default CallsPage
