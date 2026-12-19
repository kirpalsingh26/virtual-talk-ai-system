import Comment from '../models/Comment.js'
import Post from '../models/Post.js'
import { createNotification } from '../utils/notification.js'

export async function addComment(req, res) {
  const { text = '', parentCommentId = null } = req.body
  const cleanText = String(text).trim()

  if (!cleanText) {
    return res.status(400).json({ message: 'Comment text is required' })
  }

  const post = await Post.findById(req.params.postId)
  if (!post) return res.status(404).json({ message: 'Post not found' })

  if (parentCommentId) {
    const parent = await Comment.findOne({ _id: parentCommentId, postId: post._id })
    if (!parent) return res.status(404).json({ message: 'Parent comment not found' })

    parent.repliesCount += 1
    await parent.save()
  }

  const comment = await Comment.create({
    postId: post._id,
    authorId: req.user._id,
    parentCommentId: parentCommentId || null,
    text: cleanText,
  })

  await Post.updateOne({ _id: post._id }, { $inc: { commentsCount: 1 } })

  await createNotification({
    recipientId: post.authorId,
    actorId: req.user._id,
    type: 'comment',
    entityId: comment._id,
    entityModel: 'Comment',
  })

  return res.status(201).json({ comment })
}

export async function listComments(req, res) {
  const { parentCommentId = null, cursor, limit = 20 } = req.query
  const safeLimit = Math.max(1, Math.min(Number(limit) || 20, 50))

  const query = {
    postId: req.params.postId,
    parentCommentId: parentCommentId === 'null' || parentCommentId === null ? null : parentCommentId,
  }

  if (cursor) {
    query.createdAt = { $lt: new Date(cursor) }
  }

  const comments = await Comment.find(query)
    .populate('authorId', 'username fullName profileImage')
    .sort({ createdAt: -1 })
    .limit(safeLimit + 1)
    .lean()

  const hasMore = comments.length > safeLimit
  const data = hasMore ? comments.slice(0, safeLimit) : comments

  return res.status(200).json({
    comments: data,
    nextCursor: hasMore ? data[data.length - 1].createdAt : null,
  })
}
