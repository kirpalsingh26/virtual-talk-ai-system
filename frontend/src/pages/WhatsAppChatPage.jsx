import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IoArrowBackOutline,
  IoAttachOutline,
  IoCopyOutline,
  IoHappyOutline,
  IoInformationCircleOutline,
  IoLogoWhatsapp,
  IoMicOutline,
  IoPinOutline,
  IoSearchOutline,
  IoSend,
} from 'react-icons/io5'
import ChatNavRail from '../components/chat/ChatNavRail'
import {
  apiAuthedRequest,
  clearAuthToken,
  clearSessionUser,
  getAuthToken,
  getSessionUser,
  getUserProfile,
  getUserScopedStorageKey,
} from '../lib/api'

const CHAT_CACHE_KEY = 'vt_chats'

const INITIAL_CHATS = [
  {
    id: '1',
    name: 'Manveer Leet Gne',
    phone: '+91 98765 43210',
    status: 'online',
    pinned: true,
    unread: 2,
    messages: [
      { id: 'm1', from: 'them', text: 'baki code aa', time: '9:25 PM' },
      { id: 'm2', from: 'them', text: 'eda da hi auga', time: '9:25 PM' },
      { id: 'm3', from: 'me', text: 'hm menu vi ehi lagda', time: '9:26 PM', ticks: 'double' },
      { id: 'm4', from: 'me', text: 'ahi karda gpt to', time: '9:26 PM', ticks: 'double' },
      {
        id: 'm5',
        from: 'me',
        text: 'https://chatgpt.com/share/69bacd8e-89f4-8004-8d24-bb4b33c5e067',
        time: '9:37 PM',
        ticks: 'double',
        isLink: true,
      },
      { id: 'm6', from: 'them', text: 'kuch keha sir ne', time: '9:20 AM' },
      { id: 'm7', from: 'them', text: '??', time: '9:20 AM' },
      { id: 'm8', from: 'them', text: 'on my way', time: '9:24 AM' },
      { id: 'm9', from: 'me', text: 'Attendance ni deni', time: '9:21 AM', ticks: 'double' },
      { id: 'm10', from: 'me', text: 'Khenda', time: '9:21 AM', ticks: 'double' },
      { id: 'm11', from: 'me', text: 'Yes 😜', time: '9:22 AM', ticks: 'double' },
      { id: 'm12', from: 'me', text: 'Aja class ch je ana', time: '9:24 AM', ticks: 'double' },
    ],
  },
  {
    id: '2',
    name: 'Instamart',
    phone: 'Business Account',
    status: 'last seen recently',
    pinned: true,
    unread: 1,
    messages: [
      { id: 'g1', from: 'them', text: 'Hey kirpal 👋 Claim your ₹50 FREE...', time: 'Thursday' },
    ],
  },
  {
    id: '3',
    name: 'Papa Ji',
    phone: '+91 93576 21721',
    status: 'last seen today at 10:42 PM',
    pinned: false,
    unread: 0,
    messages: [{ id: 'p1', from: 'them', text: 'https://chatgpt.com/share/...', time: 'Wednesday' }],
  },
  {
    id: '4',
    name: 'PCTE B.Tech. 2022 Batch',
    phone: 'Group · 64 members',
    status: 'silent group',
    pinned: false,
    unread: 2,
    messages: [{ id: 'b1', from: 'them', text: 'Sk Gandhi: Heartiest congratulations...', time: 'Wednesday' }],
  },
]

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  return `${parts[0]?.[0] || ''}${parts[1]?.[0] || ''}`.toUpperCase() || 'CV'
}

function getLastMessage(chat) {
  return chat.messages[chat.messages.length - 1]
}

function loadSavedChats() {
  const fallback = INITIAL_CHATS
  try {
    const raw = localStorage.getItem(getUserScopedStorageKey(CHAT_CACHE_KEY))
    if (!raw) return fallback

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback

    return parsed
      .filter((chat) => chat && chat.id && chat.name && Array.isArray(chat.messages))
      .map((chat) => ({
        ...chat,
        messages: chat.messages.filter((msg) => msg && msg.id && msg.text),
      }))
      .filter((chat) => chat.messages.length > 0)
  } catch {
    return fallback
  }
}

function WhatsAppChatPage() {
  const navigate = useNavigate()
  const profile = getUserProfile()
  const sessionUser = getSessionUser()
  const [chats, setChats] = useState(() => loadSavedChats())
  const [selectedChatId, setSelectedChatId] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [messageSearch, setMessageSearch] = useState('')
  const [showMessageSearch, setShowMessageSearch] = useState(false)
  const [draft, setDraft] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showAttachments, setShowAttachments] = useState(false)
  const [showInfoPanel, setShowInfoPanel] = useState(true)
  const [mobileListOpen, setMobileListOpen] = useState(true)
  const [isRecording, setIsRecording] = useState(false)
  const [reactionFx, setReactionFx] = useState({})
  const [showCreateGroup, setShowCreateGroup] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [groupMembers, setGroupMembers] = useState('')
  const [groupError, setGroupError] = useState('')
  const [showInviteFriends, setShowInviteFriends] = useState(false)
  const [invitePhone, setInvitePhone] = useState('')
  const [inviteLink, setInviteLink] = useState('')
  const [inviteResult, setInviteResult] = useState(null)
  const [inviteError, setInviteError] = useState('')
  const [isInviteSearching, setIsInviteSearching] = useState(false)
  const [copiedInvite, setCopiedInvite] = useState(false)

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
      return
    }

    if (!profile?.firstName || !profile?.lastName) {
      navigate('/profile-setup', { replace: true })
    }
  }, [navigate, profile])

  useEffect(() => {
    if (!selectedChatId && chats.length > 0) {
      setSelectedChatId(chats[0].id)
    }
  }, [chats, selectedChatId])

  useEffect(() => {
    if (!sessionUser?.id && !sessionUser?.phoneNumber && !sessionUser?.email) return
    localStorage.setItem(getUserScopedStorageKey(CHAT_CACHE_KEY), JSON.stringify(chats))
  }, [chats, sessionUser?.countryCode, sessionUser?.phoneNumber, sessionUser?.email, sessionUser?.id])

  const filteredChats = useMemo(() => {
    const query = search.trim().toLowerCase()
    const list = chats
      .filter((chat) => {
        const last = getLastMessage(chat)
        const inSearch =
          chat.name.toLowerCase().includes(query) ||
          String(last?.text || '')
            .toLowerCase()
            .includes(query)

        if (!inSearch) return false
        if (activeFilter === 'unread') return chat.unread > 0
        if (activeFilter === 'groups') return chat.phone.toLowerCase().includes('group')
        if (activeFilter === 'pinned') return chat.pinned
        return true
      })

    return [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned))
  }, [activeFilter, chats, search])

  const selectedChat = chats.find((chat) => chat.id === selectedChatId)
  const visibleMessages = useMemo(() => {
    if (!selectedChat) return []
    const query = messageSearch.trim().toLowerCase()
    if (!query) return selectedChat.messages
    return selectedChat.messages.filter((msg) => String(msg.text || '').toLowerCase().includes(query))
  }, [messageSearch, selectedChat])

  const unreadCount = useMemo(
    () => chats.reduce((total, chat) => total + Number(chat.unread || 0), 0),
    [chats]
  )

  const chatMediaCount = useMemo(() => {
    if (!selectedChat) return 0
    return selectedChat.messages.filter((msg) => msg.isLink || /image|video|voice/i.test(msg.text || '')).length
  }, [selectedChat])

  const updateChat = (chatId, updater) => {
    setChats((prev) => prev.map((chat) => (chat.id === chatId ? updater(chat) : chat)))
  }

  useEffect(() => {
    if (!selectedChatId) return
    updateChat(selectedChatId, (chat) => ({ ...chat, unread: 0 }))
  }, [selectedChatId])

  const openChat = (chatId) => {
    setSelectedChatId(chatId)
    setMobileListOpen(false)
    setShowAttachments(false)
  }

  const sendMessage = (customText) => {
    const text = String(customText ?? draft).trim()
    if (!text || !selectedChat) return

    const now = new Date()
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    updateChat(selectedChat.id, (chat) => ({
      ...chat,
      unread: 0,
      messages: [...chat.messages, { id: crypto.randomUUID(), from: 'me', text, time, reactions: [] }],
    }))

    setDraft('')
    setShowAttachments(false)
    setIsTyping(true)

    setTimeout(() => {
      const autoReplies = ['Got it 👍', 'Sounds good!', 'I’ll check and update you.', 'Perfect, thanks for sharing.']
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)]
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

      updateChat(selectedChat.id, (chat) => ({
        ...chat,
        messages: [
          ...chat.messages,
          { id: crypto.randomUUID(), from: 'them', text: reply, time: replyTime, reactions: [] },
        ],
      }))

      setIsTyping(false)
    }, 1400)
  }

  const sendAttachment = (type) => {
    sendMessage(`Sent ${type}`)
  }

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false)
      sendMessage('🎙️ Voice note (0:07)')
      return
    }
    setIsRecording(true)
  }

  const togglePin = (chatId) => {
    updateChat(chatId, (chat) => ({ ...chat, pinned: !chat.pinned }))
  }

  const createGroupChat = (event) => {
    event.preventDefault()
    const cleanName = groupName.trim()

    if (!cleanName) {
      setGroupError('Group name is required.')
      return
    }

    const members = groupMembers
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    const now = new Date()
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    const newChat = {
      id: crypto.randomUUID(),
      name: cleanName,
      phone: `Group · ${Math.max(2, members.length + 1)} members`,
      status: 'group chat',
      pinned: false,
      unread: 0,
      messages: [
        {
          id: crypto.randomUUID(),
          from: 'them',
          text: `${profile?.firstName || 'You'} created the group`,
          time,
          reactions: [],
        },
      ],
    }

    setChats((prev) => [newChat, ...prev])
    setSelectedChatId(newChat.id)
    setShowCreateGroup(false)
    setGroupName('')
    setGroupMembers('')
    setGroupError('')
    setMobileListOpen(false)
  }

  const openInviteFriends = async () => {
    setShowInviteFriends(true)
    setInviteError('')
    setInviteResult(null)
    setCopiedInvite(false)

    try {
      const data = await apiAuthedRequest('/invite/link', {
        method: 'POST',
        body: JSON.stringify({}),
      })
      setInviteLink(data.inviteLink || '')
    } catch (error) {
      setInviteError(error.message)
    }
  }

  const searchInvitePhone = async (event) => {
    event.preventDefault()
    setInviteError('')
    setInviteResult(null)

    if (!invitePhone.trim()) {
      setInviteError('Enter a phone number to search.')
      return
    }

    setIsInviteSearching(true)
    try {
      const data = await apiAuthedRequest('/invite/search-phone', {
        method: 'POST',
        body: JSON.stringify({ phoneNumber: invitePhone }),
      })

      setInviteResult(data)

      const generated = await apiAuthedRequest('/invite/link', {
        method: 'POST',
        body: JSON.stringify({ phoneNumber: invitePhone }),
      })
      setInviteLink(generated.inviteLink || '')
    } catch (error) {
      setInviteError(error.message)
    } finally {
      setIsInviteSearching(false)
    }
  }

  const shareViaWhatsApp = () => {
    const message = `Join me on Conversify: ${inviteLink}`
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  const shareViaSms = () => {
    const message = encodeURIComponent(`Join me on Conversify: ${inviteLink}`)
    window.location.href = `sms:?&body=${message}`
  }

  const copyInviteLink = async () => {
    if (!inviteLink) return
    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopiedInvite(true)
      setTimeout(() => setCopiedInvite(false), 1200)
    } catch {
      setInviteError('Unable to copy link right now.')
    }
  }

  const addReaction = (messageId, emoji) => {
    if (!selectedChat) return

    const message = selectedChat.messages.find((msg) => msg.id === messageId)
    const currentReaction = message?.reactions?.[0] || null
    const hasReaction = currentReaction === emoji
    const reactionKey = `${messageId}:${emoji}`

    if (hasReaction) {
      setReactionFx((prev) => ({ ...prev, [reactionKey]: 'removing' }))

      setTimeout(() => {
        updateChat(selectedChat.id, (chat) => ({
          ...chat,
          messages: chat.messages.map((msg) =>
            msg.id === messageId
              ? { ...msg, reactions: [] }
              : msg
          ),
        }))

        setReactionFx((prev) => {
          const next = { ...prev }
          delete next[reactionKey]
          return next
        })
      }, 220)

      return
    }

    setReactionFx((prev) => ({ ...prev, [reactionKey]: 'adding' }))

    updateChat(selectedChat.id, (chat) => ({
      ...chat,
      messages: chat.messages.map((msg) =>
        msg.id === messageId
          ? { ...msg, reactions: [emoji] }
          : msg
      ),
    }))

    setTimeout(() => {
      setReactionFx((prev) => {
        const next = { ...prev }
        delete next[reactionKey]
        return next
      })
    }, 320)
  }

  const handleExit = () => {
    clearAuthToken()
    clearSessionUser()
    navigate('/login', { replace: true })
  }

  return (
    <main className="relative h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5] text-slate-900">
      <div className="pointer-events-none absolute -left-20 top-10 h-56 w-56 rounded-full bg-brand-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-12 h-56 w-56 rounded-full bg-emerald-200/30 blur-3xl" />
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1750px] overflow-hidden lg:grid-cols-[56px_360px_1fr] lg:gap-3 lg:p-3 xl:grid-cols-[56px_360px_1fr_320px]">
        <ChatNavRail profile={profile} />

        <aside className={`min-h-0 border-r border-slate-200 bg-white/85 backdrop-blur ${mobileListOpen ? 'block' : 'hidden'} lg:flex lg:flex-col lg:rounded-3xl lg:border lg:shadow-sm`}>
          <header className="border-b border-slate-200 px-4 py-4">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900">Chats</h2>
                <p className="text-[11px] font-medium text-slate-500">Private • groups • communities</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={openInviteFriends}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                  title="Invite friends"
                >
                  Invite
                </button>
                <span className="rounded-full bg-gradient-to-r from-emerald-100 to-brand-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">{unreadCount} unread</span>
                <button
                  type="button"
                  onClick={() => setShowCreateGroup(true)}
                  className="grid h-7 w-7 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-brand-700"
                  title="Create group"
                >
                  ✎
                </button>
              </div>
            </div>

            <div className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="w-full rounded-xl border border-slate-300 bg-white px-9 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                <IoSearchOutline className="text-[14px]" />
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All' },
                { id: 'unread', label: 'Unread' },
                { id: 'groups', label: 'Groups' },
                { id: 'pinned', label: 'Pinned' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                    activeFilter === filter.id
                      ? 'border-brand-300 bg-gradient-to-r from-brand-100 to-emerald-100 text-brand-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
            {filteredChats.length === 0 && (
              <div className="px-4 py-8 text-center text-sm text-slate-500">No chats found for this filter.</div>
            )}

            {filteredChats.map((chat) => {
              const active = chat.id === selectedChat?.id
              const last = getLastMessage(chat)
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => openChat(chat.id)}
                  className={`mb-1.5 w-full rounded-2xl border px-3 py-3 text-left transition ${
                    active
                      ? 'border-brand-200 bg-gradient-to-r from-brand-50 to-emerald-50 shadow-sm ring-1 ring-brand-100'
                      : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-500 text-xs font-bold text-white shadow-sm">
                      {getInitials(chat.name)}
                      {chat.status === 'online' && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-slate-900">{chat.name}</p>
                        <span className="text-[11px] text-slate-400">{last?.time}</span>
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <p className="truncate text-xs text-slate-500">{last?.text || 'No messages yet'}</p>
                        <div className="flex items-center gap-1">
                          {chat.pinned && <span className="text-[11px] text-slate-400">📌</span>}
                          {chat.unread > 0 && (
                            <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-emerald-500 px-1 text-[10px] font-semibold text-white">
                              {chat.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        <section className={`h-full min-h-0 flex-col bg-[#fcf5eb] ${mobileListOpen ? 'hidden' : 'flex'} lg:flex lg:rounded-3xl lg:border lg:border-slate-200 lg:bg-[#fff8ef] lg:shadow-sm`}>
          {selectedChat ? (
            <>
              <header className="flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileListOpen(true)}
                    className="grid h-8 w-8 place-items-center rounded-md text-slate-600 hover:bg-slate-100 lg:hidden"
                    title="Back to chat list"
                  >
                    <IoArrowBackOutline className="text-[18px]" />
                  </button>
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-500 text-xs font-bold text-white shadow-sm">
                    {getInitials(selectedChat.name)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{selectedChat.name}</p>
                    <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      <span className={`h-1.5 w-1.5 rounded-full ${selectedChat.status === 'online' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      <span>{selectedChat.status}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => togglePin(selectedChat.id)}
                    className="grid h-8 w-8 place-items-center rounded-md text-slate-600 hover:bg-slate-100"
                    title={selectedChat.pinned ? 'Unpin chat' : 'Pin chat'}
                  >
                    <IoPinOutline className="text-[17px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowMessageSearch((prev) => !prev)
                      if (showMessageSearch) setMessageSearch('')
                    }}
                    className="grid h-8 w-8 place-items-center rounded-md text-slate-600 hover:bg-slate-100"
                    title="Search in chat"
                  >
                    <IoSearchOutline className="text-[17px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowInfoPanel((prev) => !prev)}
                    className="grid h-8 w-8 place-items-center rounded-md text-slate-600 hover:bg-slate-100"
                    title="Chat details"
                  >
                    <IoInformationCircleOutline className="text-[18px]" />
                  </button>
                  <button type="button" onClick={handleExit} className="rounded-md border border-slate-300 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50">Exit</button>
                </div>
              </header>

              {showMessageSearch && (
                <div className="border-b border-slate-200 bg-white/90 px-4 py-2.5">
                  <input
                    value={messageSearch}
                    onChange={(e) => setMessageSearch(e.target.value)}
                    placeholder="Search messages in this chat"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand-500"
                  />
                </div>
              )}

              <div className="min-h-0 flex-1 overflow-y-auto bg-[#fcf5eb] bg-[url('https://www.transparenttextures.com/patterns/axiom-pattern.png')] px-3 py-5">
                <div className="mx-auto max-w-[940px] space-y-3">
                  {selectedChat.isGroup && (
                    <div className="mx-auto w-fit rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700">
                      Group chat · Only members can send messages
                    </div>
                  )}
                  <div className="mx-auto w-fit rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-500">Tuesday</div>

                  {visibleMessages.map((msg) => (
                    <article
                      key={msg.id}
                      className={`group relative max-w-[78%] rounded-[20px] px-3.5 py-2.5 shadow-sm transition-all duration-200 hover:-translate-y-[1px] hover:shadow-md ${msg.from === 'me' ? 'ml-auto border border-emerald-200 bg-gradient-to-br from-emerald-100 to-brand-50 text-slate-800' : 'border border-slate-200 bg-gradient-to-br from-white to-slate-50 text-slate-800'} animate-fade-up`}
                    >
                      <p className={`break-words text-[14px] leading-relaxed ${msg.isLink ? 'text-[#0f8f72] underline' : ''}`}>{msg.text}</p>
                      <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500">
                        <span>{msg.time}</span>
                        {msg.from === 'me' && <span>{msg.ticks === 'double' ? '✓✓' : '✓'}</span>}
                      </div>

                      <div
                        className={`pointer-events-none absolute -bottom-4 z-10 flex translate-y-1 scale-95 items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-1.5 py-1 opacity-0 shadow-lg backdrop-blur transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 ${
                          msg.from === 'me' ? 'right-2' : 'left-2'
                        }`}
                      >
                        {['❤️', '😂', '😭', '👍'].map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => addReaction(msg.id, emoji)}
                            className={`grid h-6 w-6 place-items-center rounded-full text-sm transition hover:bg-slate-100 ${
                              msg.reactions?.[0] === emoji ? 'bg-brand-100' : ''
                            }`}
                            title={`React ${emoji}`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>

                      {msg.reactions?.[0] && (
                        <div className={`mt-1 flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                          {[msg.reactions[0]].map((emoji) => (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() => addReaction(msg.id, emoji)}
                              className={`inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs font-semibold text-slate-700 shadow-sm transition ${
                                reactionFx[`${msg.id}:${emoji}`] === 'adding'
                                  ? 'animate-reaction-pop'
                                  : reactionFx[`${msg.id}:${emoji}`] === 'removing'
                                    ? 'animate-reaction-out'
                                    : ''
                              }`}
                              title="Click to remove reaction"
                            >
                              <span>{emoji}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}

                  {visibleMessages.length === 0 && (
                    <div className="mx-auto w-fit rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500">
                      No messages matched your search.
                    </div>
                  )}

                  {isTyping && (
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500 shadow-sm">
                      <span>typing</span>
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 [animation-delay:240ms]" />
                    </div>
                  )}
                </div>
              </div>

              <footer className="border-t border-slate-200 bg-white/90 px-3 py-3 backdrop-blur">
                <div className="mb-2 flex flex-wrap gap-2">
                  {['On my way', 'Thanks!', 'Let me check', 'Can we call?'].map((chip) => (
                    <button key={chip} type="button" onClick={() => sendMessage(chip)} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:-translate-y-0.5 hover:bg-slate-100">{chip}</button>
                  ))}
                </div>

                <div className="relative flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
                  <button
                    type="button"
                    onClick={() => setShowAttachments((prev) => !prev)}
                    className="grid h-10 w-10 place-items-center rounded-xl text-lg text-slate-600 transition hover:bg-brand-50 hover:text-brand-700"
                  >
                    <IoAttachOutline className="text-[18px]" />
                  </button>

                  {showAttachments && (
                    <div className="absolute bottom-12 left-0 z-10 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                      {[
                        { label: 'Photo', value: 'a photo 🖼️' },
                        { label: 'Document', value: 'a document 📄' },
                        { label: 'Contact', value: 'a contact 👤' },
                        { label: 'Location', value: 'a location 📍' },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => sendAttachment(item.value)}
                          className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        sendMessage()
                      }
                    }}
                    placeholder="Type a message"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-500"
                  />

                  <button type="button" className="grid h-10 w-10 place-items-center rounded-xl text-base text-slate-600 transition hover:bg-brand-50 hover:text-brand-700">
                    <IoHappyOutline className="text-[18px]" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`grid h-10 w-10 place-items-center rounded-xl text-base transition ${
                      isRecording
                        ? 'bg-rose-500 text-white hover:bg-rose-600'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                    title={isRecording ? 'Stop recording and send' : 'Record voice note'}
                  >
                    <IoMicOutline className="text-[18px]" />
                  </button>

                  <button type="button" onClick={sendMessage} disabled={!draft.trim()} className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-emerald-500 text-lg text-white shadow-sm hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50">
                    <IoSend className="text-[18px]" />
                  </button>
                </div>

                {isRecording && (
                  <p className="mt-2 text-xs font-semibold text-rose-600">Recording voice note... tap mic again to send.</p>
                )}
              </footer>
            </>
          ) : (
            <div className="grid h-full place-items-center text-sm text-slate-500">Select a chat to start messaging</div>
          )}
        </section>

        {selectedChat && showInfoPanel && (
          <aside className="hidden min-h-0 border-l border-slate-200 bg-white/90 xl:block xl:rounded-3xl xl:border xl:shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Chat details</h3>
            </div>

            <div className="px-5 py-5">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-500 text-base font-bold text-white shadow-sm">
                {getInitials(selectedChat.name)}
              </div>
              <p className="mt-3 text-center text-base font-semibold text-slate-900">{selectedChat.name}</p>
              <p className="mt-1 text-center text-xs text-slate-500">{selectedChat.phone}</p>

              <div className="mt-6 space-y-3 text-sm text-slate-700">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Shared media</p>
                  <p className="mt-1 font-semibold">{chatMediaCount} items</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Notifications</p>
                  <p className="mt-1 font-semibold">Custom alerts enabled</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Encryption</p>
                  <p className="mt-1 font-semibold">Protected end-to-end</p>
                </div>
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-full border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
              >
                Block contact
              </button>
            </div>
          </aside>
        )}
      </section>

      {showCreateGroup && (
        <div className="absolute inset-0 z-40 grid place-items-center bg-slate-900/30 p-4 backdrop-blur-sm">
          <form
            onSubmit={createGroupChat}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
          >
            <h3 className="text-lg font-bold text-slate-900">Create group chat</h3>
            <p className="mt-1 text-sm text-slate-500">Add a group name and optional member names (comma separated).</p>

            <div className="mt-4 space-y-3">
              <input
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Group name"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-500"
              />
              <input
                value={groupMembers}
                onChange={(e) => setGroupMembers(e.target.value)}
                placeholder="Members (e.g. Aman, Ritika, Papa Ji)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-500"
              />
            </div>

            {groupError && <p className="mt-3 text-sm font-semibold text-rose-600">{groupError}</p>}

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowCreateGroup(false)
                  setGroupError('')
                }}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-brand-500 to-emerald-500 px-3 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Create group
              </button>
            </div>
          </form>
        </div>
      )}

      {showInviteFriends && (
        <div className="absolute inset-0 z-40 grid place-items-center bg-slate-900/30 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Invite friends</h3>
                <p className="mt-1 text-sm text-slate-500">Search by phone number or share your invite link.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowInviteFriends(false)
                  setInviteError('')
                  setInviteResult(null)
                }}
                className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <form onSubmit={searchInvitePhone} className="mt-4 flex items-center gap-2">
              <input
                value={invitePhone}
                onChange={(e) => setInvitePhone(e.target.value)}
                placeholder="Search phone number"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                disabled={isInviteSearching}
                className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-3 py-2 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
              >
                <IoSearchOutline className="text-[16px]" />
                Search
              </button>
            </form>

            {inviteError && <p className="mt-3 text-sm font-semibold text-rose-600">{inviteError}</p>}

            {inviteResult && (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                {inviteResult.exists ? (
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Profile found</p>
                    <p className="mt-1 text-sm text-slate-700">{inviteResult.profile?.displayName}</p>
                    <p className="text-xs text-slate-500">+{inviteResult.profile?.phoneNumber}</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-semibold text-slate-900">User not found</p>
                    <p className="text-xs text-slate-500">You can invite this number using the link below.</p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={shareViaWhatsApp}
                disabled={!inviteLink}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <IoLogoWhatsapp className="text-[16px] text-emerald-600" />
                WhatsApp
              </button>
              <button
                type="button"
                onClick={shareViaSms}
                disabled={!inviteLink}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                SMS
              </button>
              <button
                type="button"
                onClick={copyInviteLink}
                disabled={!inviteLink}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <IoCopyOutline className="text-[16px]" />
                {copiedInvite ? 'Copied' : 'Copy link'}
              </button>
            </div>

            {inviteLink && (
              <p className="mt-3 truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-600">
                {inviteLink}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

export default WhatsAppChatPage
