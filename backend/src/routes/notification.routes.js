import { Router } from 'express'
import { getMyNotifications, markNotificationsRead } from '../controllers/notification.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.use(requireAuth)
router.get('/', getMyNotifications)
router.patch('/read', markNotificationsRead)

export default router
