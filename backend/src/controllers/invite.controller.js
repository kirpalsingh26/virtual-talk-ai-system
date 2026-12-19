import User from '../models/User.js'
import { isValidPhone, normalizePhone } from '../utils/auth.js'

function buildDisplayName(user) {
  const full = `${user.firstName || ''} ${user.lastName || ''}`.trim()
  if (full) return full
  return `User ${String(user.phoneNumber).slice(-4)}`
}

export async function searchUserByPhone(req, res) {
  const { phoneNumber } = req.body
  const normalizedPhone = normalizePhone(phoneNumber)

  if (!isValidPhone(normalizedPhone)) {
    return res.status(400).json({ message: 'Please provide a valid phone number' })
  }

  const user = await User.findOne({ phoneNumber: normalizedPhone }).lean()

  if (!user) {
    return res.status(200).json({
      exists: false,
      phoneNumber: normalizedPhone,
    })
  }

  return res.status(200).json({
    exists: true,
    profile: {
      id: user._id,
      displayName: buildDisplayName(user),
      phoneNumber: user.phoneNumber,
      countryCode: user.countryCode,
      isPhoneVerified: user.isPhoneVerified,
    },
  })
}

export async function generateInviteLink(req, res) {
  const { phoneNumber = '' } = req.body || {}
  const normalizedPhone = normalizePhone(phoneNumber)

  const appOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173'
  const inviterPhone = req.user?.phoneNumber || ''
  const query = new URLSearchParams()

  if (inviterPhone) query.set('ref', inviterPhone)
  if (isValidPhone(normalizedPhone)) query.set('invite', normalizedPhone)

  const inviteLink = `${appOrigin}/login${query.toString() ? `?${query.toString()}` : ''}`

  return res.status(200).json({
    inviteLink,
  })
}
