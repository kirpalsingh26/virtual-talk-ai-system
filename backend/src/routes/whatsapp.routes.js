import { Router } from 'express'
import {
  getWhatsAppConversations,
  getWhatsAppMessages,
  handleWhatsAppWebhook,
  sendWhatsAppMessage,
  verifyWhatsAppWebhook,
} from '../controllers/whatsapp.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/webhook', verifyWhatsAppWebhook)
router.post('/webhook', handleWhatsAppWebhook)

router.get('/conversations', requireAuth, getWhatsAppConversations)
router.get('/messages/:phoneNumber', requireAuth, getWhatsAppMessages)
router.post('/messages/send', requireAuth, sendWhatsAppMessage)

export default router
