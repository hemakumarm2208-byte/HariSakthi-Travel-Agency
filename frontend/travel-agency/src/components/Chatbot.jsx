import { useEffect, useRef, useState } from 'react'
import {
  MessageCircle,
  X,
  Send,
  Bot,
  LoaderCircle,
  Sparkles,
  MapPin,
  Car,
  CalendarCheck,
  Headphones,
} from 'lucide-react'
import API_URL from '../services/api'

const suggestions = [
  {
    text: 'Explore tour packages',
    icon: MapPin,
    color: 'text-green-700',
    bg: 'bg-green-50',
  },
  {
    text: 'Available vehicles',
    icon: Car,
    color: 'text-blue-700',
    bg: 'bg-blue-50',
  },
  {
    text: 'How to book a trip?',
    icon: CalendarCheck,
    color: 'text-orange-700',
    bg: 'bg-orange-50',
  },
]

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Vanakkam! 👋 Welcome to HariShakthi!\n\nI am your AI travel assistant. I can help you explore destinations, tour packages, vehicles and booking steps.\n\nHow can I help you today?',
    },
  ])

  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [messages, loading, isOpen])

  const sendMessage = async (e, selectedMessage) => {
    e?.preventDefault()

    const userMessage = (selectedMessage || message).trim()

    if (!userMessage || loading) return

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: userMessage },
    ])

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      })

      const responseText = await response.text()

      let data

      try {
        data = JSON.parse(responseText)
      } catch {
        throw new Error(
          `Invalid server response. HTTP ${response.status}.`
        )
      }

      if (!response.ok) {
        throw new Error(
          data.message || `Request failed: ${response.status}`
        )
      }

      if (!data.reply || typeof data.reply !== 'string') {
        throw new Error('AI server returned an empty response.')
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply,
        },
      ])

    } catch (error) {
      console.error('Chatbot frontend error:', error)

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Sorry! I am temporarily unavailable. Please try again later or contact our travel team.',
        },
      ])

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[999]">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[min(580px,calc(100dvh-110px))] w-[calc(100vw-32px)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl animate-fade-up">

          {/* Header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#064e3b] to-[#15803d] px-5 py-5 text-white">

            <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
            <div className="absolute -bottom-12 right-20 h-28 w-28 rounded-full bg-white/5" />

            <div className="relative flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="relative rounded-2xl bg-white/15 p-3 shadow-inner">
                  <Bot size={27} />

                  <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#064e3b] bg-green-400" />
                </div>

                <div>
                  <h3 className="text-base font-bold">
                    HariShakthi Assistant
                  </h3>

                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-green-300" />
                    <p className="text-xs text-green-100">
                      AI Travel Support
                    </p>
                  </div>
                </div>

              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-white/10 p-2 transition hover:rotate-90 hover:bg-white/20"
                aria-label="Close chatbot"
              >
                <X size={21} />
              </button>

            </div>

            <div className="relative mt-4 flex items-center gap-2 text-xs text-green-100">
              <Sparkles size={14} />
              Your friendly travel planning assistant
            </div>

          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#f8faf9] p-4">

            <div className="text-center">
              <span className="rounded-full bg-green-50 px-3 py-1 text-[10px] font-medium text-green-700">
                Welcome to HariShakthi
              </span>
            </div>

            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex items-end gap-2 ${
                  item.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >

                {item.role === 'assistant' && (
                  <div className="mb-1 rounded-xl bg-[#064e3b] p-2 text-white">
                    <Bot size={16} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                    item.role === 'user'
                      ? 'rounded-br-sm bg-[#15803d] text-white shadow-md'
                      : 'rounded-bl-sm border border-gray-100 bg-white text-gray-700 shadow-sm'
                  }`}
                >
                  {item.text}
                </div>

              </div>
            ))}

            {/* Typing animation */}
            {loading && (
              <div className="flex items-end gap-2">

                <div className="rounded-xl bg-[#064e3b] p-2 text-white">
                  <Bot size={16} />
                </div>

                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-gray-100 bg-white px-4 py-3 shadow-sm">

                  <span className="h-2 w-2 animate-bounce rounded-full bg-green-600" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-green-600 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-green-600 [animation-delay:300ms]" />

                  <span className="text-xs text-gray-500">
                    Thinking...
                  </span>

                </div>
              </div>
            )}

            {/* Quick Suggestions */}
            {messages.length === 1 && !loading && (
              <div className="space-y-2 pt-2">

                <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                  <Sparkles size={13} className="text-green-600" />
                  Quick suggestions
                </p>

                {suggestions.map((item, index) => {
                  const Icon = item.icon

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => sendMessage(null, item.text)}
                      className="flex w-full items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 text-left text-xs font-medium text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-green-200 hover:shadow-md disabled:opacity-50"
                      disabled={loading}
                    >
                      <span className={`rounded-lg p-2 ${item.bg} ${item.color}`}>
                        <Icon size={17} />
                      </span>

                      {item.text}

                      <span className="ml-auto text-gray-400">
                        →
                      </span>
                    </button>
                  )
                })}

              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="border-t border-gray-100 bg-white p-3"
          >

            <div className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-1.5 transition focus-within:border-green-500 focus-within:bg-white">

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask anything about travel..."
                maxLength={1000}
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={!message.trim() || loading}
                className="rounded-xl bg-[#15803d] p-3 text-white shadow-md transition hover:bg-[#064e3b] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                {loading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>

            </div>

            <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-gray-400">
              <Headphones size={11} />
              HariShakthi Customer Support · English · Tamil · Tanglish
            </p>

          </form>

        </div>
      )}

      {/* Floating Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#15803d] to-[#064e3b] text-white shadow-2xl transition duration-300 hover:scale-110"
          aria-label="Open AI chatbot"
        >

          <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-20" />

          <MessageCircle
            size={29}
            className="relative transition group-hover:rotate-12"
          />

          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 text-[9px] font-bold">
            1
          </span>

        </button>
      )}

    </div>
  )
}