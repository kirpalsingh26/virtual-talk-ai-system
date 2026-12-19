import Notification from '../models/Notification.js'

export async function getMyNotifications(req, res) {
  const limit = Math.max(1, Math.min(Number(req.query.limit) || 20, 50))
  const cursor = req.query.cursor ? new Date(req.query.cursor) : null

  const query = { recipientId: req.user._id }
  if (cursor) query.createdAt = { $lt: cursor }

  const notifications = await Notification.find(query)
    .populate('actorId', 'username fullName profileImage')
    .sort({ createdAt: -1 })
    .limit(limit + 1)
    .lean()

  const hasMore = notifications.length > limit
  const data = hasMore ? notifications.slice(0, limit) : notifications

  return res.status(200).json({
    notifications: data,
    unreadCount: data.filter((item) => !item.isRead).length,
    nextCursor: hasMore ? data[data.length - 1].createdAt : null,
  })
}

export async function markNotificationsRead(req, res) {
  const { ids = [] } = req.body

  if (Array.isArray(ids) && ids.length > 0) {
    await Notification.updateMany(
      { recipientId: req.user._id, _id: { $in: ids } },
      { $set: { isRead: true } }
    )
  } else {
    await Notification.updateMany(
      { recipientId: req.user._id, isRead: false },
      { $set: { isRead: true } }
    )
  }

  return res.status(200).json({ message: 'Notifications updated' })
}
