export function getWhatsAppConfig() {
  return {
    accessToken: process.env.WHATSAPP_ACCESS_TOKEN,
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID,
    verifyToken: process.env.WHATSAPP_VERIFY_TOKEN,
    apiVersion: process.env.WHATSAPP_API_VERSION || 'v21.0',
  }
}

export function isWhatsAppConfigured() {
  const { accessToken, phoneNumberId, verifyToken } = getWhatsAppConfig()
  return Boolean(accessToken && phoneNumberId && verifyToken)
}

export async function sendWhatsAppText({ toPhone, text }) {
  const { accessToken, phoneNumberId, apiVersion } = getWhatsAppConfig()

  if (!accessToken || !phoneNumberId) {
    throw new Error('WhatsApp API is not configured')
  }

  const response = await fetch(
    `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: String(toPhone || '').replace(/\D/g, ''),
        type: 'text',
        text: {
          preview_url: false,
          body: text,
        },
      }),
    }
  )

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error?.message || 'Failed to send WhatsApp message')
  }

  return data
}

export function extractWebhookMessages(payload) {
  const entries = payload?.entry || []
  const results = []

  for (const entry of entries) {
    const changes = entry?.changes || []

    for (const change of changes) {
      const value = change?.value
      const contacts = value?.contacts || []
      const messages = value?.messages || []
      const metadata = value?.metadata || {}

      for (const msg of messages) {
        const contact = contacts.find((item) => item.wa_id === msg.from) || contacts[0] || {}
        const text = msg?.text?.body || ''

        results.push({
          waMessageId: msg.id,
          fromPhone: msg.from,
          toPhone: metadata.display_phone_number || '',
          profileName: contact?.profile?.name || '',
          messageType: msg.type || 'text',
          text,
          rawPayload: msg,
        })
      }
    }
  }

  return results
}

export function extractWebhookStatuses(payload) {
  const entries = payload?.entry || []
  const results = []

  for (const entry of entries) {
    const changes = entry?.changes || []

    for (const change of changes) {
      const statuses = change?.value?.statuses || []
      for (const status of statuses) {
        results.push({
          waMessageId: status.id,
          status: status.status,
          rawPayload: status,
        })
      }
    }
  }

  return results
}
