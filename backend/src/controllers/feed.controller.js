import Follow from '../models/Follow.js'
import Post from '../models/Post.js'
import { getPagination } from '../utils/pagination.js'

export async function getHomeFeed(req, res) {
  const { limit, cursor } = getPagination(req.query, 15, 50)

  const following = await Follow.find({ followerId: req.user._id }).distinct('followingId')
  const query = {
    authorId: { $in: [...following, req.user._id] },
  }

  if (cursor) query.createdAt = { $lt: cursor }

  const posts = await Post.find(query)
    .populate('authorId', 'username fullName profileImage')
    .sort({ createdAt: -1 })
    .limit(limit + 1)
    .lean()

  const hasMore = posts.length > limit
  const data = hasMore ? posts.slice(0, limit) : posts

  return res.status(200).json({
    posts: data,
    nextCursor: hasMore ? data[data.length - 1].createdAt : null,
  })
}

export async function getExploreFeed(req, res) {
  const { limit, cursor } = getPagination(req.query, 15, 50)

  const query = { visibility: 'public' }
  if (cursor) query.createdAt = { $lt: cursor }

  const posts = await Post.find(query)
    .populate('authorId', 'username fullName profileImage')
    .sort({ likesCount: -1, createdAt: -1 })
    .limit(limit + 1)
    .lean()

  const hasMore = posts.length > limit
  const data = hasMore ? posts.slice(0, limit) : posts

  return res.status(200).json({
    posts: data,
    nextCursor: hasMore ? data[data.length - 1].createdAt : null,
  })
}
