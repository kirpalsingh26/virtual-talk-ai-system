import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import EmailOtp from '../models/EmailOtp.js'
import OtpCode from '../models/OtpCode.js'
import RefreshToken from '../models/RefreshToken.js'
import User from '../models/User.js'
import {
  generateOtp,
  isValidPhone,
  normalizePhone,
  signAccessToken,
} from '../utils/auth.js'
import {
  checkOtpViaVerify,
  isVerifyConfigured,
  sendOtpSms,
  sendOtpViaVerify,
} from '../utils/sms.js'
import { getFirebaseAdminAuth, isFirebaseAdminConfigured } from '../utils/firebase-admin.js'
import { sendEmailOtp } from '../utils/email.js'

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}

function isStrongPassword(password) {
  return /^(?=[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(String(password || ''))
}

function otpExpiryDate() {
  const minutes = Number(process.env.OTP_EXPIRES_MINUTES || 5)
  return new Date(Date.now() + minutes * 60 * 1000)
}

function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex')
}

async function issueAuthTokens(userId, device = 'web') {
  const token = signAccessToken({ sub: String(userId) })
  const refreshToken = crypto.randomBytes(48).toString('hex')

  await RefreshToken.create({
    userId,
    tokenHash: hashToken(refreshToken),
    device,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  })

  return { token, refreshToken }
}

export async function sendOtp(req, res) {
  const { countryCode = '+91', phoneNumber } = req.body
  const normalizedPhone = normalizePhone(phoneNumber)
  const expiresInMinutes = Number(process.env.OTP_EXPIRES_MINUTES || 5)
  const allowDevOtp = process.env.ALLOW_DEV_OTP === 'true'

  if (!isValidPhone(normalizedPhone)) {
    return res.status(400).json({ message: 'Please provide a valid phone number' })
  }

  if (isVerifyConfigured()) {
    try {
      const verifyResult = await sendOtpViaVerify({
        countryCode,
        phoneNumber: normalizedPhone,
      })

      if (!verifyResult.sent) {
        return res.status(503).json({
          message: verifyResult.reason || 'Unable to send OTP SMS right now.',
        })
      }

      return res.status(200).json({
        message: 'OTP sent successfully',
        phoneNumber: normalizedPhone,
        countryCode,
        expiresInMinutes,
        smsProvider: verifyResult.provider,
        smsStatus: verifyResult.status,
      })
    } catch (error) {
      return res.status(502).json({
        message:
          process.env.NODE_ENV !== 'production'
            ? `Unable to send OTP SMS right now: ${error.message}`
            : 'Unable to send OTP SMS right now. Please try again.',
      })
    }
  }

  const otpCode = generateOtp()

  await OtpCode.findOneAndUpdate(
    { phoneNumber: normalizedPhone },
    {
      countryCode,
      phoneNumber: normalizedPhone,
      otpCode,
      expiresAt: otpExpiryDate(),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  const payload = {
    message: 'OTP sent successfully',
    phoneNumber: normalizedPhone,
    countryCode,
    expiresInMinutes,
  }

  try {
    const smsResult = await sendOtpSms({
      countryCode,
      phoneNumber: normalizedPhone,
      otpCode,
      expiresInMinutes,
    })

    if (smsResult.sent) {
      payload.smsProvider = smsResult.provider
      payload.smsStatus = 'sent'
      return res.status(200).json(payload)
    }

    if (allowDevOtp && process.env.NODE_ENV !== 'production') {
      payload.smsStatus = 'not-configured'
      payload.devOtp = otpCode
      return res.status(200).json(payload)
    }

    if (process.env.NODE_ENV !== 'production') {
      return res.status(503).json({
        message: smsResult.reason || 'OTP SMS service is not configured. Please contact support.',
      })
    }

    return res.status(503).json({
      message: 'OTP SMS service is not configured. Please contact support.',
    })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('SMS OTP send failed:', error.message)

    if (allowDevOtp && process.env.NODE_ENV !== 'production') {
      payload.smsStatus = 'failed'
      payload.smsError = error.message
      payload.devOtp = otpCode
      return res.status(200).json(payload)
    }

    return res.status(502).json({
      message:
        process.env.NODE_ENV !== 'production'
          ? `Unable to send OTP SMS right now: ${error.message}`
          : 'Unable to send OTP SMS right now. Please try again.',
    })
  }
}

export async function verifyOtp(req, res) {
  const { countryCode = '+91', phoneNumber, otpCode } = req.body
  const normalizedPhone = normalizePhone(phoneNumber)

  if (!isValidPhone(normalizedPhone)) {
    return res.status(400).json({ message: 'Please provide a valid phone number' })
  }

  if (!/^\d{6}$/.test(String(otpCode || ''))) {
    return res.status(400).json({ message: 'OTP must be 6 digits' })
  }

  if (isVerifyConfigured()) {
    try {
      const verifyCheck = await checkOtpViaVerify({
        countryCode,
        phoneNumber: normalizedPhone,
        otpCode: String(otpCode),
      })

      if (!verifyCheck.approved) {
        return res.status(400).json({ message: 'Invalid or expired OTP' })
      }
    } catch (error) {
      return res.status(502).json({
        message:
          process.env.NODE_ENV !== 'production'
            ? `Unable to verify OTP right now: ${error.message}`
            : 'Unable to verify OTP right now. Please try again.',
      })
    }
  } else {
    const otpDoc = await OtpCode.findOne({
      phoneNumber: normalizedPhone,
    })

    if (!otpDoc || otpDoc.expiresAt.getTime() < Date.now()) {
      return res.status(400).json({ message: 'OTP expired. Please request a new one.' })
    }

    if (otpDoc.otpCode !== String(otpCode)) {
      return res.status(400).json({ message: 'Invalid OTP' })
    }

    await OtpCode.deleteOne({ _id: otpDoc._id })
  }

  let user = await User.findOne({ phoneNumber: normalizedPhone })
  if (!user) {
    user = await User.create({
      countryCode,
      phoneNumber: normalizedPhone,
      isPhoneVerified: true,
      lastLoginAt: new Date(),
    })
  } else {
    user.isPhoneVerified = true
    user.lastLoginAt = new Date()
    await user.save()
  }

  const { token, refreshToken } = await issueAuthTokens(user._id, req.headers['user-agent'])

  return res.status(200).json({
    message: 'Phone verified successfully',
    token,
    refreshToken,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      countryCode: user.countryCode,
      phoneNumber: user.phoneNumber,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
    },
  })
}

export async function sendEmailSignupOtp(req, res) {
  const { fullName = '', email, password } = req.body
  const normalizedEmail = normalizeEmail(email)
  const cleanName = String(fullName || '').trim()
  const expiresInMinutes = Number(process.env.OTP_EXPIRES_MINUTES || 5)

  if (!cleanName) {
    return res.status(400).json({ message: 'Full name is required' })
  }

  if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: 'Please provide a valid email address' })
  }

  if (!isStrongPassword(password)) {
    return res.status(400).json({
      message: 'Use a strong password: first letter capital, at least 8 chars, 1 lowercase, 1 number, 1 special character.',
    })
  }

  const existing = await User.findOne({ email: normalizedEmail }).lean()
  if (existing?.isEmailVerified) {
    return res.status(409).json({ message: 'Account already exists. Please login.' })
  }

  const otpCode = generateOtp()
  const passwordHash = await bcrypt.hash(String(password), 10)

  await EmailOtp.findOneAndUpdate(
    { email: normalizedEmail, purpose: 'signup' },
    {
      email: normalizedEmail,
      purpose: 'signup',
      fullName: cleanName,
      passwordHash,
      otpCode,
      expiresAt: otpExpiryDate(),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  const emailResult = await sendEmailOtp({
    email: normalizedEmail,
    otpCode,
    expiresInMinutes,
  })

  if (!emailResult.sent) {
    return res.status(503).json({ message: emailResult.reason || 'Unable to send verification email.' })
  }

  return res.status(200).json({
    message: 'Verification OTP sent to email',
    email: normalizedEmail,
    expiresInMinutes,
  })
}

export async function verifyEmailSignupOtp(req, res) {
  const { email, otpCode } = req.body
  const normalizedEmail = normalizeEmail(email)

  if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: 'Please provide a valid email address' })
  }

  if (!/^\d{6}$/.test(String(otpCode || ''))) {
    return res.status(400).json({ message: 'OTP must be 6 digits' })
  }

  const otpDoc = await EmailOtp.findOne({
    email: normalizedEmail,
    purpose: 'signup',
  })

  if (!otpDoc || otpDoc.expiresAt.getTime() < Date.now()) {
    return res.status(400).json({ message: 'OTP expired. Please request a new one.' })
  }

  if (otpDoc.otpCode !== String(otpCode)) {
    return res.status(400).json({ message: 'Invalid OTP' })
  }

  await EmailOtp.deleteOne({ _id: otpDoc._id })

  const user = await User.findOneAndUpdate(
    { email: normalizedEmail },
    {
      email: normalizedEmail,
      fullName: otpDoc.fullName,
      passwordHash: otpDoc.passwordHash,
      isEmailVerified: true,
      lastLoginAt: new Date(),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  const { token, refreshToken } = await issueAuthTokens(user._id, req.headers['user-agent'])

  return res.status(200).json({
    message: 'Email verified successfully',
    token,
    refreshToken,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      countryCode: user.countryCode,
      phoneNumber: user.phoneNumber,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
    },
  })
}

export async function loginWithEmail(req, res) {
  const { email, password } = req.body
  const normalizedEmail = normalizeEmail(email)

  if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: 'Please provide a valid email address' })
  }

  const user = await User.findOne({ email: normalizedEmail })
  if (!user || !user.passwordHash) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  const passwordMatch = await bcrypt.compare(String(password || ''), user.passwordHash)
  if (!passwordMatch) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  if (!user.isEmailVerified) {
    return res.status(403).json({ message: 'Please verify your email first.' })
  }

  user.lastLoginAt = new Date()
  await user.save()

  const { token, refreshToken } = await issueAuthTokens(user._id, req.headers['user-agent'])

  return res.status(200).json({
    message: 'Login successful',
    token,
    refreshToken,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      countryCode: user.countryCode,
      phoneNumber: user.phoneNumber,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
    },
  })
}

export async function verifyFirebase(req, res) {
  const { idToken, countryCode = '+91', phoneNumber } = req.body
  const normalizedPhone = normalizePhone(phoneNumber)

  if (!idToken) {
    return res.status(400).json({ message: 'Missing Firebase ID token' })
  }

  if (!isValidPhone(normalizedPhone)) {
    return res.status(400).json({ message: 'Please provide a valid phone number' })
  }

  if (!isFirebaseAdminConfigured()) {
    return res.status(503).json({ message: 'Firebase auth is not configured on server' })
  }

  try {
    const firebaseAuth = getFirebaseAdminAuth()
    const decoded = await firebaseAuth.verifyIdToken(idToken, true)

    const firebasePhone = normalizePhone(decoded.phone_number)
    if (!firebasePhone) {
      return res.status(400).json({ message: 'Firebase token does not include a verified phone number' })
    }

    const fullRequestedPhone = normalizePhone(`${countryCode}${normalizedPhone}`)
    const matchesRequestedPhone =
      firebasePhone === fullRequestedPhone || firebasePhone.endsWith(normalizedPhone)

    if (!matchesRequestedPhone) {
      return res.status(401).json({ message: 'Phone number mismatch for verified Firebase token' })
    }

    let user = await User.findOne({ phoneNumber: normalizedPhone })
    if (!user) {
      user = await User.create({
        countryCode,
        phoneNumber: normalizedPhone,
        isPhoneVerified: true,
        lastLoginAt: new Date(),
      })
    } else {
      user.countryCode = countryCode || user.countryCode
      user.isPhoneVerified = true
      user.lastLoginAt = new Date()
      await user.save()
    }

    const { token, refreshToken } = await issueAuthTokens(user._id, req.headers['user-agent'])

    return res.status(200).json({
      message: 'Phone verified successfully',
      token,
      refreshToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        countryCode: user.countryCode,
        phoneNumber: user.phoneNumber,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
      },
    })
  } catch (error) {
    return res.status(401).json({
      message:
        process.env.NODE_ENV !== 'production'
          ? `Firebase verification failed: ${error.message}`
          : 'Firebase verification failed',
    })
  }
}

export async function me(req, res) {
  return res.status(200).json({ user: req.user })
}

export async function refresh(req, res) {
  const { refreshToken } = req.body
  if (!refreshToken) {
    return res.status(400).json({ message: 'Refresh token is required' })
  }

  const tokenHash = hashToken(refreshToken)
  const tokenDoc = await RefreshToken.findOne({ tokenHash })

  if (!tokenDoc || tokenDoc.expiresAt.getTime() < Date.now()) {
    return res.status(401).json({ message: 'Invalid refresh token' })
  }

  const user = await User.findById(tokenDoc.userId).lean()
  if (!user) {
    await RefreshToken.deleteOne({ _id: tokenDoc._id })
    return res.status(401).json({ message: 'Invalid refresh token' })
  }

  await RefreshToken.deleteOne({ _id: tokenDoc._id })
  const issued = await issueAuthTokens(user._id, req.headers['user-agent'])

  return res.status(200).json({
    token: issued.token,
    refreshToken: issued.refreshToken,
  })
}

export async function logout(req, res) {
  const { refreshToken } = req.body
  if (refreshToken) {
    await RefreshToken.deleteOne({ tokenHash: hashToken(refreshToken) })
  }

  return res.status(200).json({ message: 'Logged out' })
}
