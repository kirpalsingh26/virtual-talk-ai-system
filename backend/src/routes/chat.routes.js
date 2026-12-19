import { Router } from 'express'
import {
  createDirectConversation,
  createGroupConversation,
  getConversationMessages,
  getConversations,
} from '../controllers/chat.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/conversations', requireAuth, getConversations)
router.get('/messages/:conversationId', requireAuth, getConversationMessages)
router.post('/conversations/group', requireAuth, createGroupConversation)
router.post('/conversations/direct', requireAuth, createDirectConversation)

export default router
