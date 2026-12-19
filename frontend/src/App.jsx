import { useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import LoaderOverlay from './components/common/LoaderOverlay'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import { getAuthToken, hasUserProfile } from './lib/api'
import AboutPage from './pages/AboutPage'
import CallsPage from './pages/CallsPage'
import CareersPage from './pages/CareersPage'
import CommunitiesPage from './pages/CommunitiesPage'
import DownloadPage from './pages/DownloadPage'
import ExplorePage from './pages/ExplorePage'
import FeaturesPage from './pages/FeaturesPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import NotificationsPage from './pages/NotificationsPage'
import PlatformDownloadPage from './pages/PlatformDownloadPage'
import ProfilePage from './pages/ProfilePage'
import ProfileSetupPage from './pages/ProfileSetupPage'
import ReelsPage from './pages/ReelsPage'
import SecurityPage from './pages/SecurityPage'
import SettingsPage from './pages/SettingsPage'
import SocialHomePage from './pages/SocialHomePage'
import StatusPage from './pages/StatusPage'
import SupportPage from './pages/SupportPage'
import WhatsAppChatPage from './pages/WhatsAppChatPage'

function App() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const { pathname } = useLocation()
  const isAuthed = Boolean(getAuthToken())
  const profileReady = hasUserProfile()

  const isChatOnlyMode = useMemo(
    () => isAuthed && profileReady,
    [isAuthed, profileReady]
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + Math.floor(Math.random() * 4) + 1, 100)
        if (next === 100) {
          clearInterval(timer)
          setTimeout(() => setIsLoading(false), 350)
        }
        return next
      })
    }, 35)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!isLoading) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [pathname, isLoading])

  useEffect(() => {
    const allowedChatModePaths = [
      '/chat',
      '/whatsapp',
      '/settings',
      '/calls',
      '/status',
      '/communities',
      '/profile',
      '/social',
      '/explore',
      '/notifications',
      '/reels',
    ]
    if (!isLoading && isChatOnlyMode && !allowedChatModePaths.includes(pathname)) {
      navigate('/social', { replace: true })
    }
  }, [isLoading, isChatOnlyMode, pathname, navigate])

  return (
    <>
      <LoaderOverlay isLoading={isLoading} progress={progress} />

      <div
        className={`min-h-screen bg-[#fcf5eb] text-slate-900 antialiased transition-all duration-700 ${
          isLoading ? 'scale-[1.015] opacity-0 blur-sm' : 'scale-100 opacity-100 blur-0'
        }`}
      >
        {!isChatOnlyMode && <Header />}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/download/:platform" element={<PlatformDownloadPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/profile-setup" element={<ProfileSetupPage />} />
          <Route path="/chat" element={<WhatsAppChatPage />} />
          <Route path="/whatsapp" element={<WhatsAppChatPage />} />
          <Route path="/calls" element={<CallsPage />} />
          <Route path="/status" element={<StatusPage />} />
          <Route path="/communities" element={<CommunitiesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/social" element={<SocialHomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/reels" element={<ReelsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        {!isChatOnlyMode && <Footer />}
      </div>
    </>
  )
}

export default App
