import { useLocation, useNavigate } from 'react-router-dom'
import {
  IoCompassOutline,
  IoCallOutline,
  IoChatbubbleEllipsesOutline,
  IoLogOutOutline,
  IoNotificationsOutline,
  IoPeopleOutline,
  IoPersonCircleOutline,
  IoPlayCircleOutline,
  IoRadioOutline,
  IoSettingsOutline,
  IoHomeOutline,
} from 'react-icons/io5'
import { clearAuthToken, clearRefreshToken, clearSessionUser } from '../../lib/api'

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  return `${parts[0]?.[0] || ''}${parts[1]?.[0] || ''}`.toUpperCase() || 'CV'
}

function ChatNavRail({ profile }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleLogout = () => {
    clearAuthToken()
    clearRefreshToken()
    clearSessionUser()
    navigate('/login', { replace: true })
  }

  const navItems = [
    { id: 'social', path: '/social', icon: IoHomeOutline, title: 'Home feed' },
    { id: 'explore', path: '/explore', icon: IoCompassOutline, title: 'Explore' },
    { id: 'notifications', path: '/notifications', icon: IoNotificationsOutline, title: 'Notifications' },
    { id: 'reels', path: '/reels', icon: IoPlayCircleOutline, title: 'Reels' },
    { id: 'chat', path: '/chat', icon: IoChatbubbleEllipsesOutline, title: 'Chats' },
    { id: 'calls', path: '/calls', icon: IoCallOutline, title: 'Calls' },
    { id: 'status', path: '/status', icon: IoRadioOutline, title: 'Status' },
    { id: 'communities', path: '/communities', icon: IoPeopleOutline, title: 'Communities' },
  ]

  return (
    <aside className="hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 shadow-sm lg:flex lg:flex-col lg:items-center lg:justify-between lg:py-3">
      <div className="flex flex-col items-center gap-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.path || (item.path === '/chat' && pathname === '/whatsapp')

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.path)}
              className={`grid h-11 w-11 place-items-center rounded-xl transition ${
                active
                  ? 'bg-gradient-to-br from-brand-500 to-emerald-500 text-white shadow-md'
                  : 'text-slate-500 hover:bg-white hover:text-brand-700'
              }`}
              title={item.title}
            >
              <Icon className="text-[22px]" />
            </button>
          )
        })}
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/settings')}
          className={`grid h-11 w-11 place-items-center rounded-xl transition ${
            pathname === '/settings'
              ? 'bg-gradient-to-br from-brand-500 to-emerald-500 text-white shadow-md'
              : 'text-slate-500 hover:bg-white hover:text-brand-700'
          }`}
          title="Settings"
        >
          <IoSettingsOutline className="text-[22px]" />
        </button>

        <button
          type="button"
          onClick={() => navigate('/profile')}
          className={`grid h-11 w-11 place-items-center overflow-hidden rounded-2xl border transition ${
            pathname === '/profile'
              ? 'border-brand-300 ring-2 ring-brand-200'
              : 'border-slate-200 hover:border-brand-300'
          }`}
          title="Profile"
        >
          {profile?.profileImage ? (
            <img src={profile.profileImage} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center bg-emerald-600 text-xs font-bold text-white">
              {getInitials(`${profile?.firstName || ''} ${profile?.lastName || ''}`)}
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="grid h-10 w-10 place-items-center rounded-xl text-slate-500 hover:bg-white hover:text-brand-700"
          title="Open profile"
        >
          <IoPersonCircleOutline className="text-[24px]" />
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="grid h-10 w-10 place-items-center rounded-xl text-rose-500 transition hover:bg-rose-50 hover:text-rose-600"
          title="Logout"
        >
          <IoLogOutOutline className="text-[22px]" />
        </button>
      </div>
    </aside>
  )
}

export default ChatNavRail
