import mongoose from 'mongoose'

const emailOtpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    purpose: {
      type: String,
      enum: ['signup', 'login'],
      default: 'signup',
      index: true,
    },
    otpCode: {
      type: String,
      required: true,
    },
    fullName: {
      type: String,
      trim: true,
    },
    passwordHash: {
      type: String,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 },
    },
  },
  { timestamps: true }
)

emailOtpSchema.index({ email: 1, purpose: 1 }, { unique: true })

const EmailOtp = mongoose.model('EmailOtp', emailOtpSchema)

export default EmailOtp
