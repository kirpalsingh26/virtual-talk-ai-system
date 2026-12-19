import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatNavRail from '../components/chat/ChatNavRail'
import { apiAuthedRequest, getAuthToken, getUserProfile } from '../lib/api'
import { getNotifications } from '../lib/socialApi'

function NotificationsPage() {
  const navigate = useNavigate()
  const profile = getUserProfile()
  const [items, setItems] = useState([])

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
      return
    }

    if (!profile?.firstName || !profile?.lastName) {
      navigate('/profile-setup', { replace: true })
    }
  }, [navigate, profile])

  useEffect(() => {
    let mounted = true
    getNotifications().then((data) => {
      if (mounted) setItems(data.notifications || [])
    }).catch(() => {})

    return () => {
      mounted = false
    }
  }, [])

  return (
    <main className="h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5]">
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1500px] lg:grid-cols-[56px_1fr] lg:gap-3 lg:p-3">
        <ChatNavRail profile={profile} />
        <section className="min-h-0 overflow-y-auto rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
            <button
              type="button"
              onClick={async () => {
                await apiAuthedRequest('/notifications/read', { method: 'PATCH', body: JSON.stringify({}) })
                setItems((prev) => prev.map((item) => ({ ...item, isRead: true })))
              }}
              className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-400 hover:text-brand-700"
            >
              Mark all read
            </button>
          </div>

          <div className="space-y-2">
            {items.map((item) => (
              <article key={item._id} className={`rounded-xl border p-3 ${item.isRead ? 'border-slate-200 bg-white' : 'border-brand-200 bg-brand-50/40'}`}>
                <p className="text-sm font-semibold text-slate-900">{item.type.replace('_', ' ')}</p>
                <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
              </article>
            ))}
            {items.length === 0 && <p className="text-sm text-slate-500">No notifications yet.</p>}
          </div>
        </section>
      </section>
    </main>
  )
}

export default NotificationsPage
