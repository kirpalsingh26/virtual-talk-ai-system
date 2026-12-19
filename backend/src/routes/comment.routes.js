import { Router } from 'express'
import { addComment, listComments } from '../controllers/comment.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.use(requireAuth)
router.get('/post/:postId', listComments)
router.post('/post/:postId', addComment)

export default router
