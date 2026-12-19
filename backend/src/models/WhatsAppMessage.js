import mongoose from 'mongoose'

const whatsAppMessageSchema = new mongoose.Schema(
  {
    waMessageId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    fromPhone: {
      type: String,
      required: true,
      index: true,
    },
    toPhone: {
      type: String,
      default: '',
    },
    profileName: {
      type: String,
      default: '',
    },
    direction: {
      type: String,
      enum: ['inbound', 'outbound'],
      required: true,
    },
    messageType: {
      type: String,
      default: 'text',
    },
    text: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      default: 'received',
    },
    rawPayload: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
  }
)

const WhatsAppMessage = mongoose.model('WhatsAppMessage', whatsAppMessageSchema)

export default WhatsAppMessage
