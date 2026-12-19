import jwt from 'jsonwebtoken'

export function signAccessToken(payload) {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET is not set in environment variables')
  }

  return jwt.sign(payload, secret, {
    expiresIn: '7d',
  })
}

export function normalizePhone(phone) {
  return String(phone || '').replace(/\D/g, '')
}

export function isValidPhone(phone) {
  return /^\d{8,14}$/.test(phone)
}

export function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000))
}
