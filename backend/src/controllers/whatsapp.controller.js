import WhatsAppMessage from '../models/WhatsAppMessage.js'
import {
  extractWebhookMessages,
  extractWebhookStatuses,
  getWhatsAppConfig,
  isWhatsAppConfigured,
  sendWhatsAppText,
} from '../utils/whatsapp.js'

export async function verifyWhatsAppWebhook(req, res) {
  const mode = req.query['hub.mode']
  const token = req.query['hub.verify_token']
  const challenge = req.query['hub.challenge']
  const { verifyToken } = getWhatsAppConfig()

  if (mode === 'subscribe' && token && verifyToken && token === verifyToken) {
    return res.status(200).send(challenge)
  }

  return res.status(403).json({ message: 'Webhook verification failed' })
}

export async function handleWhatsAppWebhook(req, res) {
  const payload = req.body || {}

  try {
    const messages = extractWebhookMessages(payload)
    for (const msg of messages) {
      await WhatsAppMessage.findOneAndUpdate(
        { waMessageId: msg.waMessageId },
        {
          ...msg,
          direction: 'inbound',
          status: 'received',
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      )
    }

    const statuses = extractWebhookStatuses(payload)
    for (const item of statuses) {
      await WhatsAppMessage.findOneAndUpdate(
        { waMessageId: item.waMessageId },
        {
          status: item.status,
          rawPayload: item.rawPayload,
        }
      )
    }

    return res.status(200).json({ received: true })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('WhatsApp webhook handling failed:', error.message)
    return res.status(500).json({ message: 'Failed to process webhook' })
  }
}

export async function getWhatsAppConversations(req, res) {
  const conversations = await WhatsAppMessage.aggregate([
    {
      $sort: { createdAt: -1 },
    },
    {
      $group: {
        _id: '$fromPhone',
        profileName: { $first: '$profileName' },
        lastMessage: { $first: '$text' },
        lastMessageAt: { $first: '$createdAt' },
        unreadCount: {
          $sum: {
            $cond: [{ $eq: ['$direction', 'inbound'] }, 1, 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        phoneNumber: '$_id',
        profileName: 1,
        lastMessage: 1,
        lastMessageAt: 1,
        unreadCount: 1,
      },
    },
    {
      $sort: { lastMessageAt: -1 },
    },
  ])

  return res.status(200).json({ conversations })
}

export async function getWhatsAppMessages(req, res) {
  const phoneNumber = String(req.params.phoneNumber || '').replace(/\D/g, '')

  if (!phoneNumber) {
    return res.status(400).json({ message: 'Phone number is required' })
  }

  const messages = await WhatsAppMessage.find({ fromPhone: phoneNumber })
    .sort({ createdAt: 1 })
    .lean()

  return res.status(200).json({ messages })
}

export async function sendWhatsAppMessage(req, res) {
  if (!isWhatsAppConfigured()) {
    return res.status(503).json({ message: 'WhatsApp API is not configured' })
  }

  const { toPhone, text } = req.body
  const cleanedPhone = String(toPhone || '').replace(/\D/g, '')
  const cleanText = String(text || '').trim()

  if (!cleanedPhone || cleanedPhone.length < 8) {
    return res.status(400).json({ message: 'Please provide a valid destination phone number' })
  }

  if (!cleanText) {
    return res.status(400).json({ message: 'Message text is required' })
  }

  try {
    const response = await sendWhatsAppText({
      toPhone: cleanedPhone,
      text: cleanText,
    })

    const waMessageId = response?.messages?.[0]?.id

    if (waMessageId) {
      await WhatsAppMessage.findOneAndUpdate(
        { waMessageId },
        {
          waMessageId,
          fromPhone: cleanedPhone,
          toPhone: response?.contacts?.[0]?.wa_id || '',
          profileName: '',
          direction: 'outbound',
          messageType: 'text',
          text: cleanText,
          status: 'sent',
          rawPayload: response,
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      )
    }

    return res.status(200).json({
      message: 'WhatsApp message sent successfully',
      providerResponse: response,
    })
  } catch (error) {
    return res.status(502).json({
      message:
        process.env.NODE_ENV !== 'production'
          ? `Failed to send WhatsApp message: ${error.message}`
          : 'Failed to send WhatsApp message',
    })
  }
}
