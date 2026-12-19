const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api'

const TOKEN_KEY = 'vt_token'
const REFRESH_TOKEN_KEY = 'vt_refresh_token'
const PROFILE_KEY = 'vt_profile'
const SESSION_USER_KEY = 'vt_session_user'

function getUserScope(user) {
  const phone = String(user?.phoneNumber || '').replace(/\D/g, '')
  if (phone) {
    const code = String(user?.countryCode || '').replace(/\s+/g, '')
    return `${code}${phone}`
  }

  const email = String(user?.email || '').trim().toLowerCase()
  if (email) return `email:${email}`

  return String(user?.id || '')
}

function getScopedStorageKey(baseKey, user) {
  const scope = getUserScope(user)
  return scope ? `${baseKey}:${scope}` : baseKey
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setRefreshToken(token) {
  if (!token) return
  localStorage.setItem(REFRESH_TOKEN_KEY, token)
}

export function clearRefreshToken() {
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

export function getSessionUser() {
  const raw = localStorage.getItem(SESSION_USER_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function setSessionUser(user) {
  if (!user?.id && !user?.phoneNumber && !user?.email) return
  localStorage.setItem(
    SESSION_USER_KEY,
    JSON.stringify({
      id: user.id,
      fullName: user.fullName || '',
      email: String(user.email || '').trim().toLowerCase(),
      countryCode: user.countryCode || '+91',
      phoneNumber: String(user.phoneNumber || '').replace(/\D/g, ''),
    })
  )
}

export function clearSessionUser() {
  localStorage.removeItem(SESSION_USER_KEY)
}

export function getUserProfile() {
  const currentUser = getSessionUser()
  const scopedKey = getScopedStorageKey(PROFILE_KEY, currentUser)
  const raw = localStorage.getItem(scopedKey) || localStorage.getItem(PROFILE_KEY)
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw)

    if (currentUser && !localStorage.getItem(scopedKey)) {
      localStorage.setItem(scopedKey, JSON.stringify(parsed))
    }

    return parsed
  } catch {
    return null
  }
}

export function hasUserProfile() {
  const profile = getUserProfile()
  return Boolean(profile?.firstName && profile?.lastName)
}

export function setUserProfile(profile) {
  const scopedKey = getScopedStorageKey(PROFILE_KEY, getSessionUser())
  localStorage.setItem(scopedKey, JSON.stringify(profile))
}

export function clearUserProfile() {
  const scopedKey = getScopedStorageKey(PROFILE_KEY, getSessionUser())
  localStorage.removeItem(scopedKey)
}

export function getUserScopedStorageKey(baseKey) {
  return getScopedStorageKey(baseKey, getSessionUser())
}

export async function apiRequest(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    })
  } catch {
    throw new Error('Unable to reach server. Please make sure backend is running on http://localhost:5001')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

export async function apiAuthedRequest(path, options = {}) {
  const token = getAuthToken()

  return apiRequest(path, {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
}

export { API_BASE_URL }
