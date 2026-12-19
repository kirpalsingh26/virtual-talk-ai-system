import Follow from '../models/Follow.js'
import Post from '../models/Post.js'
import User from '../models/User.js'
import { createNotification } from '../utils/notification.js'

function toPublicUser(user, meId) {
  return {
    id: String(user._id),
    fullName: user.fullName || '',
    username: user.username || '',
    bio: user.bio || '',
    email: user.email || '',
    profileImage: user.profileImage || '',
    followersCount: user.followersCount || 0,
    followingCount: user.followingCount || 0,
    postsCount: user.postsCount || 0,
    isPrivate: Boolean(user.isPrivate),
    isMe: String(user._id) === String(meId),
  }
}

export async function getMySocialProfile(req, res) {
  const me = await User.findById(req.user._id).lean()
  if (!me) return res.status(404).json({ message: 'User not found' })

  return res.status(200).json({ profile: toPublicUser(me, req.user._id) })
}

export async function updateMySocialProfile(req, res) {
  const { fullName, username, bio, profileImage, isPrivate } = req.body
  const updates = {}

  if (typeof fullName === 'string') updates.fullName = fullName.trim()
  if (typeof bio === 'string') updates.bio = bio.trim().slice(0, 160)
  if (typeof profileImage === 'string') updates.profileImage = profileImage.trim()
  if (typeof isPrivate === 'boolean') updates.isPrivate = isPrivate

  if (typeof username === 'string') {
    const clean = username.trim().toLowerCase()
    if (!/^[a-z0-9._]{3,30}$/.test(clean)) {
      return res.status(400).json({ message: 'Username must be 3-30 chars and use letters, numbers, dot or underscore.' })
    }

    const existing = await User.findOne({ username: clean, _id: { $ne: req.user._id } }).lean()
    if (existing) return res.status(409).json({ message: 'Username already taken' })
    updates.username = clean
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).lean()
  return res.status(200).json({ profile: toPublicUser(user, req.user._id) })
}

export async function getUserProfileByUsername(req, res) {
  const username = String(req.params.username || '').trim().toLowerCase()
  const user = await User.findOne({ username }).lean()
  if (!user) return res.status(404).json({ message: 'Profile not found' })

  const postCount = await Post.countDocuments({ authorId: user._id })
  const isFollowing = await Follow.exists({ followerId: req.user._id, followingId: user._id })

  return res.status(200).json({
    profile: {
      ...toPublicUser(user, req.user._id),
      postsCount: postCount,
      isFollowing: Boolean(isFollowing),
    },
  })
}

export async function followUser(req, res) {
  const targetId = req.params.userId
  if (String(targetId) === String(req.user._id)) {
    return res.status(400).json({ message: 'You cannot follow yourself' })
  }

  const target = await User.findById(targetId)
  if (!target) return res.status(404).json({ message: 'User not found' })

  const existing = await Follow.findOne({ followerId: req.user._id, followingId: target._id }).lean()
  if (!existing) {
    await Follow.create({ followerId: req.user._id, followingId: target._id })
    await User.updateOne({ _id: req.user._id }, { $inc: { followingCount: 1 } })
    await User.updateOne({ _id: target._id }, { $inc: { followersCount: 1 } })
    await createNotification({
      recipientId: target._id,
      actorId: req.user._id,
      type: 'follow',
      entityId: req.user._id,
      entityModel: 'User',
    })
  }

  return res.status(200).json({ message: 'Followed successfully' })
}

export async function unfollowUser(req, res) {
  const targetId = req.params.userId
  const removed = await Follow.findOneAndDelete({ followerId: req.user._id, followingId: targetId })

  if (removed) {
    await User.updateOne({ _id: req.user._id }, { $inc: { followingCount: -1 } })
    await User.updateOne({ _id: targetId }, { $inc: { followersCount: -1 } })
  }

  return res.status(200).json({ message: 'Unfollowed successfully' })
}

export async function getFollowSuggestions(req, res) {
  const followingIds = await Follow.find({ followerId: req.user._id }).distinct('followingId')
  const users = await User.find({
    _id: { $nin: [...followingIds, req.user._id] },
  })
    .sort({ followersCount: -1, createdAt: -1 })
    .limit(10)
    .lean()

  return res.status(200).json({
    users: users.map((u) => toPublicUser(u, req.user._id)),
  })
}
