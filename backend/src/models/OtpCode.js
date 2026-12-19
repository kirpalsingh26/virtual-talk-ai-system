import mongoose from 'mongoose'

const otpCodeSchema = new mongoose.Schema(
  {
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    countryCode: {
      type: String,
      required: true,
    },
    otpCode: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 },
    },
  },
  { timestamps: true }
)

const OtpCode = mongoose.model('OtpCode', otpCodeSchema)

export default OtpCode
