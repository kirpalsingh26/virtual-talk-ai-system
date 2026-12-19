import nodemailer from 'nodemailer'

function getEmailConfig() {
  return {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
  }
}

export function isEmailConfigured() {
  const { host, port, user, pass, from } = getEmailConfig()
  return Boolean(host && port && user && pass && from)
}

export async function sendEmailOtp({ email, otpCode, expiresInMinutes = 5 }) {
  const config = getEmailConfig()

  if (!isEmailConfigured()) {
    return {
      sent: false,
      reason: 'Email service is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and EMAIL_FROM.',
    }
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  })

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0f172a; line-height: 1.45;">
      <h2 style="margin-bottom: 8px;">Conversify Email Verification</h2>
      <p style="margin: 0 0 10px;">Use this OTP to verify your email:</p>
      <div style="font-size: 28px; letter-spacing: 6px; font-weight: 700; color: #0f8f72; margin: 8px 0 12px;">${otpCode}</div>
      <p style="margin: 0 0 8px;">This code expires in ${expiresInMinutes} minute(s).</p>
      <p style="margin: 0; color: #64748b; font-size: 12px;">If you did not request this, you can safely ignore this email.</p>
    </div>
  `

  const message = await transporter.sendMail({
    from: config.from,
    to: email,
    subject: 'Your Conversify OTP code',
    text: `Your Conversify OTP is ${otpCode}. It expires in ${expiresInMinutes} minute(s).`,
    html,
  })

  return {
    sent: true,
    messageId: message.messageId,
  }
}
