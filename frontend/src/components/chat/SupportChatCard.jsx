import { useEffect, useRef, useState } from 'react'

function SupportChatCard() {
  const [chatInput, setChatInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [brain, setBrain] = useState({
    userName: '',
    lastTopic: 'general',
    turns: 0,
  })
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      from: 'bot',
      text: "Hey! I'm Ava 👋 I can help with app issues or just chat. What's up?",
    },
  ])
  const chatContainerRef = useRef(null)

  const quickQuestions = [
    'Hi Ava 👋',
    'I can’t log in',
    'Tell me a joke',
    'Motivate me',
  ]

  const pick = (items) => items[Math.floor(Math.random() * items.length)]

  const getBotReply = (text) => {
    const input = text.toLowerCase()

    const nameMatch = input.match(
      /(?:my name is|i am|i'm|call me)\s+([a-zA-Z][a-zA-Z\s'-]{1,20})/
    )
    if (nameMatch?.[1]) {
      const name = nameMatch[1].trim().split(' ')[0]
      setBrain((prev) => ({ ...prev, userName: name, lastTopic: 'intro' }))
      return `Nice to meet you, ${name}! I’ll remember that.`
    }

    if (input.includes('what is my name') || input.includes("what's my name")) {
      return brain.userName
        ? `Your name is ${brain.userName}.`
        : 'You have not told me your name yet. Say “my name is ...”.'
    }

    if (/(hi|hello|hey|yo|sup|good morning|good evening)/.test(input)) {
      const greeting = brain.userName ? `Hey ${brain.userName}!` : 'Hey there!'
      return `${greeting} Want help with the app, or just a friendly chat?`
    }

    if (input.includes('how are you')) {
      return 'I’m doing great, thanks for asking. How is your day going?'
    }

    if (input.includes('joke')) {
      return pick([
        'Why do programmers prefer dark mode? Because light attracts bugs.',
        'I would tell you a UDP joke, but you might not get it.',
        'Why was the JavaScript file sad? It did not know how to “null” its feelings.',
      ])
    }

    if (input.includes('motivate') || input.includes('motivation')) {
      return 'Small progress is still progress. One step now is better than waiting for perfect.'
    }

    if (input.includes('thank')) {
      return 'Anytime. I’m here whenever you need me.'
    }

    if (input.includes('bye') || input.includes('goodnight') || input.includes('see you')) {
      return 'See you soon 👋 Take care.'
    }

    if (input.includes('time')) {
      return `Current time is ${new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })}.`
    }

    if (input.includes('date') || input.includes('today')) {
      return `Today is ${new Date().toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })}.`
    }

    if (input.includes('login') || input.includes('sign in')) {
      setBrain((prev) => ({ ...prev, lastTopic: 'support-login' }))
      return 'Let’s fix login together: double-check email/password, then refresh and try again. Still stuck? Tap “Forgot password” and retry after a minute.'
    }

    if (input.includes('password') || input.includes('reset')) {
      setBrain((prev) => ({ ...prev, lastTopic: 'support-password' }))
      return 'No worries — go to Login → Forgot password, open the reset link from your email, and set a new password. If the email is missing, check spam/promotions.'
    }

    if (input.includes('payment') || input.includes('billing') || input.includes('charge')) {
      setBrain((prev) => ({ ...prev, lastTopic: 'support-payment' }))
      return 'Got you. Check card details, balance, and OTP completion first. If payment was charged but not activated, it usually syncs within 24 hours.'
    }

    if (input.includes('video') || input.includes('call') || input.includes('audio') || input.includes('mic')) {
      setBrain((prev) => ({ ...prev, lastTopic: 'support-calls' }))
      return 'Try this quick fix: allow mic/camera permissions, switch Wi‑Fi/mobile network, then rejoin the call. Updating app/browser also helps a lot.'
    }

    if (input.includes('slow') || input.includes('lag') || input.includes('performance')) {
      setBrain((prev) => ({ ...prev, lastTopic: 'support-performance' }))
      return 'Let’s speed it up: close extra tabs/apps, restart the app, and use a stable connection. If it’s still slow, I can walk you through deeper checks.'
    }

    if (input.includes('help')) {
      return 'Absolutely. I can chat casually, answer basic questions, and help solve login, payment, call, and performance issues.'
    }

    if (brain.lastTopic.startsWith('support-')) {
      return 'Got it. If you share the exact error text, I can give more precise steps for that issue.'
    }

    return 'That sounds interesting. Tell me a bit more and I’ll keep the conversation going.'
  }

  const sendMessage = (rawText) => {
    const message = rawText.trim()
    if (!message) return

    const userMessage = {
      id: Date.now(),
      from: 'user',
      text: message,
    }

    setChatMessages((prev) => [...prev, userMessage])
    setIsTyping(true)
    setBrain((prev) => ({ ...prev, turns: prev.turns + 1 }))

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: 'bot',
          text: getBotReply(message),
        },
      ])
      setIsTyping(false)
    }, 700)
  }

  useEffect(() => {
    const chatContainer = chatContainerRef.current
    if (!chatContainer) return

    chatContainer.scrollTo({
      top: chatContainer.scrollHeight,
      behavior: 'smooth',
    })
  }, [chatMessages, isTyping])

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-brand-200/90 blur-2xl" />
      <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-emerald-200/90 blur-2xl" />
      <div className="animate-soft-float pointer-events-none absolute right-8 top-8 h-16 w-16 rounded-full bg-brand-100/90 blur-2xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 p-5 shadow-soft backdrop-blur">
        <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-full bg-brand-100 blur-2xl" />

        <div className="relative mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-500 text-white shadow-sm ring-4 ring-brand-100">
              ✓
            </div>
            <div>
              <p className="text-sm font-semibold">Ava</p>
              <p className="text-xs text-slate-500">Online now • your chat buddy</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {quickQuestions.map((question) => (
            <button
              key={question}
              onClick={() => sendMessage(question)}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
            >
              {question}
            </button>
          ))}
        </div>

        <div
          ref={chatContainerRef}
          className="h-[290px] space-y-3 overflow-y-auto rounded-2xl border border-slate-100 bg-gradient-to-b from-slate-50 via-white to-slate-50 p-3"
        >
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm transition ${
                msg.from === 'user'
                  ? 'ml-auto rounded-br-sm bg-[#dcf8c6] text-slate-800'
                  : 'rounded-bl-sm border border-slate-100 bg-white text-slate-700'
              }`}
            >
              {msg.text}
            </div>
          ))}

          {isTyping && (
            <div className="max-w-[60%] rounded-2xl rounded-bl-sm border border-slate-100 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                <span
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"
                  style={{ animationDelay: '120ms' }}
                />
                <span
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"
                  style={{ animationDelay: '240ms' }}
                />
              </span>
            </div>
          )}
        </div>

        <form
          className="mt-4 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm transition focus-within:border-brand-400"
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage(chatInput)
            setChatInput('')
          }}
        >
          <input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Type your message..."
            className="w-full bg-transparent px-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-sm font-semibold text-white transition hover:scale-105 hover:bg-brand-600"
          >
            ➜
          </button>
        </form>
      </div>
    </div>
  )
}

export default SupportChatCard
