import Post from '../models/Post.js'
import User from '../models/User.js'
import { createNotification } from '../utils/notification.js'

function parseHashtags(caption = '') {
  const matches = String(caption).match(/#[\w]+/g) || []
  return [...new Set(matches.map((tag) => tag.slice(1).toLowerCase()))]
}

function sanitizeMedia(media = []) {
  return media
    .filter((item) => item && typeof item.url === 'string' && item.url.trim())
    .map((item) => ({
      url: item.url.trim(),
      mediaType: item.mediaType === 'video' ? 'video' : 'image',
      width: item.width,
      height: item.height,
      duration: item.duration,
    }))
}

export async function createPost(req, res) {
  const { caption = '', media = [], visibility = 'public' } = req.body
  const normalizedMedia = sanitizeMedia(media)

  if (normalizedMedia.length === 0) {
    return res.status(400).json({ message: 'At least one image/video is required' })
  }

  const post = await Post.create({
    authorId: req.user._id,
    caption: String(caption).trim(),
    hashtags: parseHashtags(caption),
    media: normalizedMedia,
    visibility: visibility === 'followers' ? 'followers' : 'public',
  })

  await User.updateOne({ _id: req.user._id }, { $inc: { postsCount: 1 } })
  return res.status(201).json({ post })
}

export async function getPostById(req, res) {
  const post = await Post.findById(req.params.postId)
    .populate('authorId', 'username fullName profileImage')
    .lean()

  if (!post) return res.status(404).json({ message: 'Post not found' })
  return res.status(200).json({ post })
}

export async function updatePost(req, res) {
  const { caption = '', visibility } = req.body
  const post = await Post.findOne({ _id: req.params.postId, authorId: req.user._id })
  if (!post) return res.status(404).json({ message: 'Post not found' })

  post.caption = String(caption).trim()
  post.hashtags = parseHashtags(caption)
  if (visibility === 'public' || visibility === 'followers') {
    post.visibility = visibility
  }

  await post.save()
  return res.status(200).json({ post })
}

export async function deletePost(req, res) {
  const post = await Post.findOneAndDelete({ _id: req.params.postId, authorId: req.user._id })
  if (!post) return res.status(404).json({ message: 'Post not found' })

  await User.updateOne({ _id: req.user._id }, { $inc: { postsCount: -1 } })
  return res.status(200).json({ message: 'Post deleted' })
}

export async function likePost(req, res) {
  const post = await Post.findById(req.params.postId)
  if (!post) return res.status(404).json({ message: 'Post not found' })

  const already = post.likedBy.some((id) => String(id) === String(req.user._id))
  if (!already) {
    post.likedBy.push(req.user._id)
    post.likesCount += 1
    await post.save()

    await createNotification({
      recipientId: post.authorId,
      actorId: req.user._id,
      type: 'like',
      entityId: post._id,
      entityModel: 'Post',
    })
  }

  return res.status(200).json({ likesCount: post.likesCount })
}

export async function unlikePost(req, res) {
  const post = await Post.findById(req.params.postId)
  if (!post) return res.status(404).json({ message: 'Post not found' })

  const before = post.likedBy.length
  post.likedBy = post.likedBy.filter((id) => String(id) !== String(req.user._id))
  if (post.likedBy.length !== before) {
    post.likesCount = Math.max(0, post.likesCount - 1)
    await post.save()
  }

  return res.status(200).json({ likesCount: post.likesCount })
}

export async function savePost(req, res) {
  const post = await Post.findById(req.params.postId)
  if (!post) return res.status(404).json({ message: 'Post not found' })

  const updated = await User.updateOne(
    { _id: req.user._id, savedPosts: { $ne: post._id } },
    { $push: { savedPosts: post._id } }
  )

  if (updated.modifiedCount > 0) {
    await Post.updateOne({ _id: post._id }, { $inc: { savesCount: 1 } })
  }

  return res.status(200).json({ message: 'Post saved' })
}

export async function unsavePost(req, res) {
  const postId = req.params.postId
  const updated = await User.updateOne(
    { _id: req.user._id },
    { $pull: { savedPosts: postId } }
  )

  if (updated.modifiedCount > 0) {
    await Post.updateOne({ _id: postId }, { $inc: { savesCount: -1 } })
  }

  return res.status(200).json({ message: 'Post removed from saved' })
}

export async function getSavedPosts(req, res) {
  const me = await User.findById(req.user._id).select('savedPosts').lean()
  const ids = me?.savedPosts || []

  const posts = await Post.find({ _id: { $in: ids } })
    .populate('authorId', 'username fullName profileImage')
    .sort({ createdAt: -1 })
    .lean()

  return res.status(200).json({ posts })
}
