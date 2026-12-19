import twilio from 'twilio'

function getSmsConfig() {
  return {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    fromPhone: process.env.TWILIO_PHONE_NUMBER,
    verifyServiceSid: process.env.TWILIO_VERIFY_SERVICE_SID,
  }
}

function getMissingSmsConfigKeys() {
  const { accountSid, authToken, fromPhone } = getSmsConfig()
  return [
    !accountSid ? 'TWILIO_ACCOUNT_SID' : null,
    !authToken ? 'TWILIO_AUTH_TOKEN' : null,
    !fromPhone ? 'TWILIO_PHONE_NUMBER' : null,
  ].filter(Boolean)
}

export function isSmsConfigured() {
  return getMissingSmsConfigKeys().length === 0
}

export function isVerifyConfigured() {
  const { accountSid, authToken, verifyServiceSid } = getSmsConfig()
  return Boolean(accountSid && authToken && verifyServiceSid)
}

export async function sendOtpViaVerify({ countryCode, phoneNumber }) {
  const { accountSid, authToken, verifyServiceSid } = getSmsConfig()
  const fullPhone = `${countryCode}${phoneNumber}`

  if (!accountSid || !authToken || !verifyServiceSid) {
    return {
      sent: false,
      provider: 'twilio-verify',
      reason: 'Twilio Verify is not configured',
    }
  }

  if (!accountSid.startsWith('AC')) {
    throw new Error('TWILIO_ACCOUNT_SID must start with AC (account SID)')
  }

  if (!verifyServiceSid.startsWith('VA')) {
    throw new Error('TWILIO_VERIFY_SERVICE_SID must start with VA')
  }

  const client = twilio(accountSid, authToken)

  const verification = await client.verify.v2
    .services(verifyServiceSid)
    .verifications.create({
      to: fullPhone,
      channel: 'sms',
    })

  return {
    sent: verification.status === 'pending',
    provider: 'twilio-verify',
    sid: verification.sid,
    status: verification.status,
  }
}

export async function checkOtpViaVerify({ countryCode, phoneNumber, otpCode }) {
  const { accountSid, authToken, verifyServiceSid } = getSmsConfig()
  const fullPhone = `${countryCode}${phoneNumber}`

  if (!accountSid || !authToken || !verifyServiceSid) {
    return {
      approved: false,
      reason: 'Twilio Verify is not configured',
    }
  }

  const client = twilio(accountSid, authToken)

  const check = await client.verify.v2
    .services(verifyServiceSid)
    .verificationChecks.create({
      to: fullPhone,
      code: otpCode,
    })

  return {
    approved: check.status === 'approved',
    status: check.status,
  }
}

export async function sendOtpSms({ countryCode, phoneNumber, otpCode, expiresInMinutes }) {
  const fullPhone = `${countryCode}${phoneNumber}`

  if (!isSmsConfigured()) {
    const missingKeys = getMissingSmsConfigKeys()
    return {
      sent: false,
      provider: 'none',
      reason: `SMS provider is not configured. Missing: ${missingKeys.join(', ')}`,
    }
  }

  const { accountSid, authToken, fromPhone } = getSmsConfig()

  if (!accountSid.startsWith('AC')) {
    throw new Error('TWILIO_ACCOUNT_SID must start with AC (account SID), not service SID')
  }

  if (!fromPhone.startsWith('+')) {
    throw new Error('TWILIO_PHONE_NUMBER must be in E.164 format, example: +14155552671')
  }

  const client = twilio(accountSid, authToken)

  const body = `Your Conversify OTP is ${otpCode}. It expires in ${expiresInMinutes} minute(s). Do not share this code.`

  const message = await client.messages.create({
    body,
    from: fromPhone,
    to: fullPhone,
  })

  return {
    sent: true,
    provider: 'twilio',
    messageSid: message.sid,
  }
}
