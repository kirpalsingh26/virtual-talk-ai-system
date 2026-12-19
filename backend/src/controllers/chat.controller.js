import mongoose from 'mongoose'
import Conversation from '../models/Conversation.js'
import Message from '../models/Message.js'
import User from '../models/User.js'
import { isValidPhone, normalizePhone } from '../utils/auth.js'

function buildUserLabel(user) {
  const full = `${user.firstName || ''} ${user.lastName || ''}`.trim()
  if (full) return full
  return `+${user.countryCode?.replace('+', '') || ''}${user.phoneNumber}`
}

function toIsoTime(dateLike) {
  if (!dateLike) return ''
  return new Date(dateLike).toISOString()
}

async function ensureParticipant(conversationId, userId) {
  const convo = await Conversation.findOne({
    _id: conversationId,
    participants: userId,
  }).lean()
  return Boolean(convo)
}

export async function getConversations(req, res) {
  const userId = req.user._id

  const conversations = await Conversation.find({ participants: userId })
    .populate('participants', 'phoneNumber countryCode firstName lastName')
    .sort({ updatedAt: -1 })
    .lean()

  const conversationIds = conversations.map((c) => c._id)

  const latestMessages = await Message.aggregate([
    { $match: { conversationId: { $in: conversationIds } } },
    { $sort: { createdAt: -1 } },
    {
      $group: {
        _id: '$conversationId',
        text: { $first: '$text' },
        createdAt: { $first: '$createdAt' },
      },
    },
  ])

  const latestMap = new Map(latestMessages.map((m) => [String(m._id), m]))

  const payload = conversations.map((conversation) => {
    const latest = latestMap.get(String(conversation._id))
    const other = conversation.participants.find((p) => String(p._id) !== String(userId))

    return {
      id: String(conversation._id),
      isGroup: conversation.isGroup,
      name: conversation.isGroup
        ? conversation.name || 'Group chat'
        : buildUserLabel(other || conversation.participants[0]),
      phone: conversation.isGroup
        ? `Group · ${conversation.participants.length} members`
        : `+${(other?.countryCode || '').replace('+', '')}${other?.phoneNumber || ''}`,
      status: conversation.isGroup ? 'group chat' : 'online',
      pinned: false,
      unread: 0,
      lastMessage: latest
        ? {
            text: latest.text,
            time: toIsoTime(latest.createdAt),
          }
        : null,
      messages: latest
        ? [
            {
              id: `preview-${conversation._id}`,
              from: 'them',
              text: latest.text,
              time: toIsoTime(latest.createdAt),
              reactions: [],
            },
          ]
        : [],
    }
  })

  return res.status(200).json({ conversations: payload })
}

export async function getConversationMessages(req, res) {
  const { conversationId } = req.params
  const userId = req.user._id

  if (!mongoose.Types.ObjectId.isValid(conversationId)) {
    return res.status(400).json({ message: 'Invalid conversation id' })
  }

  const allowed = await ensureParticipant(conversationId, userId)
  if (!allowed) {
    return res.status(403).json({ message: 'Not allowed to access this conversation' })
  }

  const messages = await Message.find({ conversationId })
    .sort({ createdAt: 1 })
    .lean()

  return res.status(200).json({
    messages: messages.map((message) => ({
      id: String(message._id),
      from: String(message.senderId) === String(userId) ? 'me' : 'them',
      text: message.text,
      time: toIsoTime(message.createdAt),
      reactions: [],
    })),
  })
}

export async function createGroupConversation(req, res) {
  const { name = '', members = '' } = req.body
  const userId = req.user._id

  const cleanName = String(name).trim()
  if (!cleanName) {
    return res.status(400).json({ message: 'Group name is required' })
  }

  const parsedMembers = String(members)
    .split(',')
    .map((item) => normalizePhone(item))
    .filter(Boolean)

  const users = await User.find({ phoneNumber: { $in: parsedMembers } })
    .select('_id')
    .lean()

  const participants = Array.from(
    new Set([String(userId), ...users.map((u) => String(u._id))])
  ).map((id) => new mongoose.Types.ObjectId(id))

  const conversation = await Conversation.create({
    name: cleanName,
    isGroup: true,
    participants,
    createdBy: userId,
  })

  await Message.create({
    conversationId: conversation._id,
    senderId: userId,
    text: `${req.user.phoneNumber} created the group`,
  })

  return res.status(201).json({
    conversation: {
      id: String(conversation._id),
      name: conversation.name,
      isGroup: true,
      phone: `Group · ${participants.length} members`,
      status: 'group chat',
      pinned: false,
      unread: 0,
      messages: [],
    },
  })
}

export async function createDirectConversation(req, res) {
  const { phoneNumber } = req.body
  const userId = req.user._id
  const normalizedPhone = normalizePhone(phoneNumber)

  if (!isValidPhone(normalizedPhone)) {
    return res.status(400).json({ message: 'Please provide a valid phone number' })
  }

  const target = await User.findOne({ phoneNumber: normalizedPhone }).lean()
  if (!target) {
    return res.status(404).json({ message: 'User not found' })
  }

  const existing = await Conversation.findOne({
    isGroup: false,
    participants: { $all: [userId, target._id], $size: 2 },
  }).lean()

  if (existing) {
    return res.status(200).json({ conversationId: String(existing._id) })
  }

  const created = await Conversation.create({
    isGroup: false,
    participants: [userId, target._id],
    createdBy: userId,
  })

  return res.status(201).json({ conversationId: String(created._id) })
}
