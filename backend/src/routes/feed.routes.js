import { Router } from 'express'
import { getExploreFeed, getHomeFeed } from '../controllers/feed.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.use(requireAuth)
router.get('/home', getHomeFeed)
router.get('/explore', getExploreFeed)

export default router
