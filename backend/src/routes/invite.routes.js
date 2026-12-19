import { Router } from 'express'
import { generateInviteLink, searchUserByPhone } from '../controllers/invite.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.post('/search-phone', requireAuth, searchUserByPhone)
router.post('/link', requireAuth, generateInviteLink)

export default router
