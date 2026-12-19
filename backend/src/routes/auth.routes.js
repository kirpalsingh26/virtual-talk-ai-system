import { Router } from 'express'
import {
  logout,
	loginWithEmail,
	me,
	refresh,
	sendEmailSignupOtp,
	sendOtp,
	verifyEmailSignupOtp,
	verifyFirebase,
	verifyOtp,
} from '../controllers/auth.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.post('/send-otp', sendOtp)
router.post('/verify-otp', verifyOtp)
router.post('/firebase-verify', verifyFirebase)
router.post('/email/send-signup-otp', sendEmailSignupOtp)
router.post('/email/verify-signup-otp', verifyEmailSignupOtp)
router.post('/email/login', loginWithEmail)
router.post('/refresh', refresh)
router.post('/logout', logout)
router.get('/me', requireAuth, me)

export default router
