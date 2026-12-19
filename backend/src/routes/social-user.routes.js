import { Router } from 'express'
import {
  followUser,
  getFollowSuggestions,
  getMySocialProfile,
  getUserProfileByUsername,
  unfollowUser,
  updateMySocialProfile,
} from '../controllers/social-user.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.use(requireAuth)
router.get('/me', getMySocialProfile)
router.patch('/me', updateMySocialProfile)
router.get('/suggestions', getFollowSuggestions)
router.get('/:username', getUserProfileByUsername)
router.post('/:userId/follow', followUser)
router.delete('/:userId/follow', unfollowUser)

export default router
