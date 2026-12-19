import { Router } from 'express'
import {
  createPost,
  deletePost,
  getPostById,
  getSavedPosts,
  likePost,
  savePost,
  unlikePost,
  unsavePost,
  updatePost,
} from '../controllers/post.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.use(requireAuth)
router.post('/', createPost)
router.get('/saved', getSavedPosts)
router.get('/:postId', getPostById)
router.patch('/:postId', updatePost)
router.delete('/:postId', deletePost)
router.post('/:postId/like', likePost)
router.delete('/:postId/like', unlikePost)
router.post('/:postId/save', savePost)
router.delete('/:postId/save', unsavePost)

export default router
