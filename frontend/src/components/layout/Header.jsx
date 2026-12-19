import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { clearAuthToken, clearRefreshToken, clearUserProfile, getAuthToken } from '../../lib/api'

function Header() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(getAuthToken()))

  useEffect(() => {
    setIsLoggedIn(Boolean(getAuthToken()))
  }, [pathname])

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 transition ${
      isActive
        ? 'bg-brand-100 text-brand-800'
        : 'text-slate-700 hover:bg-slate-100 hover:text-brand-700'
    }`

  const handleLogout = () => {
    clearAuthToken()
    clearRefreshToken()
    clearUserProfile()
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#fcf5eb]/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-xl font-semibold text-slate-900">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white shadow-sm">
            ✓
          </span>
          Conversify
        </NavLink>
        <nav className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/80 p-1 text-sm font-medium md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/features" className={navLinkClass}>
            Features
          </NavLink>
          <NavLink to="/security" className={navLinkClass}>
            Security
          </NavLink>
          <NavLink to="/download" className={navLinkClass}>
            Download
          </NavLink>
          {isLoggedIn && (
            <NavLink to="/chat" className={navLinkClass}>
              Chats
            </NavLink>
          )}
          <NavLink to="/support" className={navLinkClass}>
            Support
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </nav>
        <div className="flex items-center gap-2">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700 sm:block"
              >
                Log in
              </Link>
              <Link
                to="/login"
                className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Get Started
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700"
            >
              Log out
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
