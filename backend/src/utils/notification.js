import Notification from '../models/Notification.js'
import { emitToUser } from '../socket-hub.js'

export async function createNotification({ recipientId, actorId, type, entityId, entityModel }) {
  if (!recipientId || !actorId || String(recipientId) === String(actorId)) return null

  const notification = await Notification.create({
    recipientId,
    actorId,
    type,
    entityId,
    entityModel,
  })

  const payload = {
    id: String(notification._id),
    recipientId: String(notification.recipientId),
    actorId: String(notification.actorId),
    type: notification.type,
    entityId: String(notification.entityId),
    entityModel: notification.entityModel,
    isRead: notification.isRead,
    createdAt: notification.createdAt,
  }

  emitToUser(recipientId, 'notification:new', payload)
  return notification
}
