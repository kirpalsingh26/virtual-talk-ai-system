import jwt from 'jsonwebtoken'
import Conversation from './models/Conversation.js'
import Message from './models/Message.js'
import User from './models/User.js'
import { emitToUser } from './socket-hub.js'

function toIsoTime(dateLike) {
  if (!dateLike) return ''
  return new Date(dateLike).toISOString()
}

export function setupSocket(io) {
  const onlineUsers = new Map()

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token || ''
      if (!token) return next(new Error('Unauthorized'))

      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      const user = await User.findById(decoded.sub).lean()
      if (!user) return next(new Error('Unauthorized'))

      socket.user = user
      return next()
    } catch {
      return next(new Error('Unauthorized'))
    }
  })

  io.on('connection', (socket) => {
    const userId = String(socket.user._id)
    socket.join(`user:${userId}`)
    onlineUsers.set(userId, socket.id)
    io.emit('presence:update', { userId, online: true })

    socket.on('presence:check', ({ userId: targetUserId }, callback) => {
      callback?.({ online: onlineUsers.has(String(targetUserId || '')) })
    })

    socket.on('join_conversation', async ({ conversationId }) => {
      if (!conversationId) return
      const allowed = await Conversation.findOne({
        _id: conversationId,
        participants: userId,
      }).lean()

      if (allowed) {
        socket.join(`conversation:${conversationId}`)
      }
    })

    socket.on('typing:start', ({ conversationId, toUserId }) => {
      if (!conversationId || !toUserId) return
      emitToUser(toUserId, 'typing:update', {
        conversationId,
        fromUserId: userId,
        typing: true,
      })
    })

    socket.on('typing:stop', ({ conversationId, toUserId }) => {
      if (!conversationId || !toUserId) return
      emitToUser(toUserId, 'typing:update', {
        conversationId,
        fromUserId: userId,
        typing: false,
      })
    })

    socket.on('message:seen', ({ conversationId, messageId }) => {
      if (!conversationId || !messageId) return
      io.to(`conversation:${conversationId}`).emit('message:seen', {
        conversationId,
        messageId,
        seenBy: userId,
        seenAt: new Date().toISOString(),
      })
    })

    socket.on('send_message', async (payload, callback) => {
      try {
        const conversationId = String(payload?.conversationId || '')
        const text = String(payload?.text || '').trim()

        if (!conversationId || !text) {
          callback?.({ ok: false, message: 'Invalid message payload' })
          return
        }

        const conversation = await Conversation.findOne({
          _id: conversationId,
          participants: userId,
        }).lean()

        if (!conversation) {
          callback?.({ ok: false, message: 'Conversation not found' })
          return
        }

        const message = await Message.create({
          conversationId,
          senderId: userId,
          text,
        })

        const eventPayload = {
          conversationId,
          message: {
            id: String(message._id),
            from: 'them',
            senderId: userId,
            text: message.text,
            time: toIsoTime(message.createdAt),
            reactions: [],
          },
        }

        io.to(`conversation:${conversationId}`).emit('message:new', eventPayload)
        callback?.({ ok: true })
      } catch {
        callback?.({ ok: false, message: 'Unable to send message' })
      }
    })

    socket.on('disconnect', () => {
      onlineUsers.delete(userId)
      io.emit('presence:update', { userId, online: false })
    })
  })
}
