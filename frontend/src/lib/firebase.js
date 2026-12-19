import { initializeApp } from 'firebase/app'
import { getAuth, RecaptchaVerifier } from 'firebase/auth'

let firebaseApp
let firebaseAuth
let recaptchaVerifier

function getFirebaseConfig() {
  return {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  }
}

function isFirebaseClientConfigured() {
  const config = getFirebaseConfig()
  return Boolean(config.apiKey && config.authDomain && config.projectId && config.appId)
}

export function getFirebaseAuth() {
  if (!isFirebaseClientConfigured()) {
    throw new Error('Firebase is not configured. Set VITE_FIREBASE_* values in frontend .env.')
  }

  if (!firebaseApp) {
    firebaseApp = initializeApp(getFirebaseConfig())
  }

  if (!firebaseAuth) {
    firebaseAuth = getAuth(firebaseApp)
  }

  return firebaseAuth
}

export function getRecaptchaVerifier(containerId = 'firebase-recaptcha') {
  const auth = getFirebaseAuth()

  if (!recaptchaVerifier) {
    recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {},
    })
  }

  return recaptchaVerifier
}

export async function resetRecaptcha() {
  if (!recaptchaVerifier) return
  try {
    recaptchaVerifier.clear()
  } catch {
    // no-op
  }
  recaptchaVerifier = null
}
