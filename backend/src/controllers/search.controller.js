import Post from '../models/Post.js'
import User from '../models/User.js'

export async function searchUsers(req, res) {
  const q = String(req.query.q || '').trim()
  if (!q) return res.status(200).json({ users: [] })

  const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')

  const users = await User.find({
    $or: [{ username: regex }, { fullName: regex }],
  })
    .select('username fullName profileImage followersCount')
    .limit(20)
    .lean()

  return res.status(200).json({ users })
}

export async function searchPosts(req, res) {
  const q = String(req.query.q || '').trim()
  if (!q) return res.status(200).json({ posts: [] })

  const searchTerm = q.startsWith('#') ? q.slice(1) : q

  const posts = await Post.find({
    $or: [
      { hashtags: searchTerm.toLowerCase() },
      { $text: { $search: q } },
    ],
  })
    .populate('authorId', 'username fullName profileImage')
    .sort({ createdAt: -1 })
    .limit(20)
    .lean()

  return res.status(200).json({ posts })
}
