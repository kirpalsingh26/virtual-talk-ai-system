import { Router } from 'express'
import {
  createHighlight,
  createStory,
  getHighlights,
  getStories,
  viewStory,
} from '../controllers/story.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()

router.use(requireAuth)
router.get('/', getStories)
router.post('/', createStory)
router.post('/:storyId/view', viewStory)
router.get('/highlights/:userId', getHighlights)
router.post('/highlights', createHighlight)

export default router
