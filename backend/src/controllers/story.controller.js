import Highlight from '../models/Highlight.js'
import Story from '../models/Story.js'
import { createNotification } from '../utils/notification.js'

export async function createStory(req, res) {
  const { mediaUrl, mediaType = 'image', caption = '' } = req.body
  if (!mediaUrl || typeof mediaUrl !== 'string') {
    return res.status(400).json({ message: 'Story media URL is required' })
  }

  const story = await Story.create({
    authorId: req.user._id,
    mediaUrl: mediaUrl.trim(),
    mediaType: mediaType === 'video' ? 'video' : 'image',
    caption: String(caption || '').trim(),
  })

  return res.status(201).json({ story })
}

export async function getStories(req, res) {
  const stories = await Story.find({ expiresAt: { $gt: new Date() } })
    .populate('authorId', 'username fullName profileImage')
    .sort({ createdAt: -1 })
    .lean()

  return res.status(200).json({ stories })
}

export async function viewStory(req, res) {
  const story = await Story.findById(req.params.storyId)
  if (!story) return res.status(404).json({ message: 'Story not found' })

  const exists = story.viewers.some((v) => String(v.userId) === String(req.user._id))
  if (!exists) {
    story.viewers.push({ userId: req.user._id, viewedAt: new Date() })
    await story.save()

    await createNotification({
      recipientId: story.authorId,
      actorId: req.user._id,
      type: 'story_view',
      entityId: story._id,
      entityModel: 'Story',
    })
  }

  return res.status(200).json({ message: 'Viewed' })
}

export async function createHighlight(req, res) {
  const { title = '', storyIds = [], coverUrl = '' } = req.body
  if (!title.trim()) return res.status(400).json({ message: 'Highlight title is required' })

  const highlight = await Highlight.create({
    userId: req.user._id,
    title: String(title).trim(),
    storyIds: Array.isArray(storyIds) ? storyIds : [],
    coverUrl: String(coverUrl || '').trim(),
  })

  return res.status(201).json({ highlight })
}

export async function getHighlights(req, res) {
  const highlights = await Highlight.find({ userId: req.params.userId })
    .sort({ createdAt: -1 })
    .lean()

  return res.status(200).json({ highlights })
}
