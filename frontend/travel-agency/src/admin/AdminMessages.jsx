
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Mail,
  RefreshCw,
  CheckCircle,
  Search,
  Send,
  Clock,
  Inbox,
  Sparkles,
  XCircle,
  UserRound,
} from 'lucide-react'
import API_URL from '../services/api'

function AdminMessages() {
  const navigate = useNavigate()

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const fetchMessages = async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('adminToken')

      if (!token) {
        navigate('/admin/login')
        return
      }

      const response = await fetch(`${API_URL}/api/contact`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load messages')
      }

      setMessages(Array.isArray(data) ? data : data.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  const markAsRead = async (id) => {
    try {
      setUpdatingId(id)
      setError('')

      const token = localStorage.getItem('adminToken')

      const response = await fetch(`${API_URL}/api/contact/${id}/read`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update message')
      }

      setMessages((previous) =>
        previous.map((msg) =>
          msg._id === id ? { ...msg, status: 'Read' } : msg
        )
      )
    } catch (err) {
      setError(err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  // Open Gmail Compose with customer details
  const getReplyLink = (msg) => {
    const subject = `Re: ${msg.subject || 'Your enquiry to HariShakthi'}`

    const body = `Hi ${msg.name || 'Customer'},

Thank you for contacting HariShakthi.

Regarding your message,

[Write your reply here]

Best Regards,
HariShakthi Travel Agency
harishakthitra@gmail.com`

    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: msg.email || '',
      su: subject,
      body,
    })

    return `https://mail.google.com/mail/?${params.toString()}`
  }

  const filteredMessages = useMemo(() => {
    const searchText = search.toLowerCase().trim()

    return messages.filter((msg) => {
      return (
        (msg.name || '').toLowerCase().includes(searchText) ||
        (msg.email || '').toLowerCase().includes(searchText) ||
        (msg.subject || '').toLowerCase().includes(searchText) ||
        (msg.message || '').toLowerCase().includes(searchText)
      )
    })
  }, [messages, search])

  const unreadCount = messages.filter(
    (msg) => msg.status === 'New'
  ).length

  const stats = [
    {
      title: 'Total Messages',
      count: messages.length,
      icon: Inbox,
      color: 'bg-green-100 text-green-700',
      description: 'All customer enquiries',
    },
    {
      title: 'Unread Messages',
      count: unreadCount,
      icon: Clock,
      color: 'bg-amber-100 text-amber-700',
      description: 'Messages waiting for attention',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f6f9f6] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-700">
            <Sparkles size={16} />
            Communication Management
          </div>

          <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
            Customer Messages
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Read customer enquiries and reply directly through email.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh Messages
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <XCircle size={20} />
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="mb-8 grid gap-5 sm:grid-cols-2">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="group rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-3 text-4xl font-bold text-green-950">
                    {loading ? '...' : stat.count}
                  </h2>

                  <p className="mt-2 text-xs text-gray-400">
                    {stat.description}
                  </p>
                </div>

                <div className={`rounded-2xl p-4 ${stat.color} transition group-hover:scale-110`}>
                  <Icon size={30} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Search */}
      <div className="mb-6 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
        <h3 className="font-bold text-green-950">Message Inbox</h3>

        <p className="mt-1 text-sm text-gray-500">
          Search by customer name, email, subject or message.
        </p>

        <div className="relative mt-4">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer messages..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
          />
        </div>
      </div>

      {/* Messages */}
      <div className="space-y-5">
        {loading ? (
          <div className="rounded-2xl border border-green-100 bg-white py-16 text-center">
            <RefreshCw
              size={32}
              className="mx-auto animate-spin text-green-700"
            />
            <p className="mt-4 text-sm text-gray-500">
              Loading messages...
            </p>
          </div>
        ) : messages.length === 0 ? (
          <div className="rounded-2xl border border-green-100 bg-white px-5 py-16 text-center shadow-sm">
            <Mail size={42} className="mx-auto text-gray-400" />

            <h2 className="mt-4 text-xl font-bold text-green-950">
              No messages yet
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Customer messages will appear here.
            </p>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="rounded-2xl border border-green-100 bg-white px-5 py-16 text-center shadow-sm">
            <Search size={38} className="mx-auto text-gray-400" />

            <h2 className="mt-4 text-xl font-bold text-green-950">
              No matching messages
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try another search term.
            </p>

            <button
              onClick={() => setSearch('')}
              className="mt-5 rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
            >
              Clear Search
            </button>
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <div
              key={msg._id}
              className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:shadow-md"
            >
              {/* Message Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-green-50 p-5 sm:flex-row sm:items-start sm:p-6">
                <div className="flex gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-800">
                    <UserRound size={23} />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-green-950">
                      {msg.subject || 'No Subject'}
                    </h2>

                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {msg.name || 'Customer'}
                    </p>

                    <p className="mt-1 break-all text-sm text-gray-500">
                      {msg.email}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      {msg.createdAt
                        ? new Date(msg.createdAt).toLocaleString('en-IN')
                        : '-'}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${
                    msg.status === 'New'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {msg.status === 'New' ? 'Unread' : 'Read'}
                </span>
              </div>

              {/* Message Content */}
              <div className="p-5 sm:p-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-green-700">
                  Customer Message
                </p>

                <div className="whitespace-pre-wrap break-words rounded-xl bg-[#f6f9f6] p-5 text-sm leading-7 text-gray-700">
                  {msg.message}
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap gap-3">
                  {msg.email ? (
                    <a
                      href={getReplyLink(msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      <Send size={17} />
                      Reply via Gmail
                    </a>
                  ) : (
                    <span className="rounded-xl bg-gray-100 px-4 py-3 text-sm text-gray-500">
                      Customer email unavailable
                    </span>
                  )}

                  {msg.status === 'New' && (
                    <button
                      onClick={() => markAsRead(msg._id)}
                      disabled={updatingId === msg._id}
                      className="inline-flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-5 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-100 disabled:opacity-50"
                    >
                      {updatingId === msg._id ? (
                        <RefreshCw size={17} className="animate-spin" />
                      ) : (
                        <CheckCircle size={17} />
                      )}

                      {updatingId === msg._id ? 'Updating...' : 'Mark as Read'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {!loading && messages.length > 0 && (
        <p className="mt-5 text-sm text-gray-500">
          Showing{' '}
          <span className="font-semibold text-green-800">
            {filteredMessages.length}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-green-800">
            {messages.length}
          </span>{' '}
          messages
        </p>
      )}
    </div>
  )
}

export default AdminMessages
