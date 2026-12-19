import { Router } from 'express'
import { searchPosts, searchUsers } from '../controllers/search.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.use(requireAuth)
router.get('/users', searchUsers)
router.get('/posts', searchPosts)

export default router
