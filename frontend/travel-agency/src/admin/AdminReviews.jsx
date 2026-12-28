
import { useEffect, useState } from 'react'
import {
  Star,
  Eye,
  EyeOff,
  Trash2,
  RefreshCw,
  MessageSquare,
  CheckCircle2,
  EyeClosed,
  CalendarDays,
  Package,
  UserRound,
  LoaderCircle,
} from 'lucide-react'
import API_URL from '../services/api'

export default function AdminReviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const token = localStorage.getItem('adminToken')

  const fetchReviews = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_URL}/api/reviews/admin/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load reviews')
      }

      setReviews(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id)

      const response = await fetch(`${API_URL}/api/reviews/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update review')
      }

      await fetchReviews()
    } catch (err) {
      alert(err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  const deleteReview = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this review?'
    )

    if (!confirmDelete) return

    try {
      setDeletingId(id)

      const response = await fetch(`${API_URL}/api/reviews/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete review')
      }

      setReviews((prev) => prev.filter((review) => review._id !== id))
      alert('Review deleted successfully')
    } catch (err) {
      alert(err.message)
    } finally {
      setDeletingId(null)
    }
  }

  const publishedCount = reviews.filter(
    (review) => review.status === 'Published'
  ).length

  const hiddenCount = reviews.filter(
    (review) => review.status === 'Hidden'
  ).length

  const stats = [
    {
      title: 'Total Reviews',
      value: reviews.length,
      icon: MessageSquare,
      color: 'text-emerald-700',
      bg: 'bg-emerald-50',
    },
    {
      title: 'Published',
      value: publishedCount,
      icon: CheckCircle2,
      color: 'text-green-700',
      bg: 'bg-green-50',
    },
    {
      title: 'Hidden',
      value: hiddenCount,
      icon: EyeClosed,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <Star size={16} fill="currentColor" />
              CUSTOMER FEEDBACK
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Customer Reviews
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage customer ratings, feedback and published reviews.
            </p>
          </div>

          <button
            onClick={fetchReviews}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh Reviews
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <h2 className="mt-3 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-4 ${stat.bg}`}>
                    <Icon size={24} className={stat.color} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-red-700">{error}</p>

            <button
              onClick={fetchReviews}
              className="text-sm font-bold text-red-700 hover:underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="rounded-2xl border border-slate-100 bg-white py-20 text-center shadow-sm">
            <LoaderCircle
              size={38}
              className="mx-auto animate-spin text-emerald-700"
            />
            <p className="mt-4 font-medium text-slate-500">
              Loading customer reviews...
            </p>
          </div>
        ) : reviews.length === 0 ? (
          /* Empty State */
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
              <MessageSquare size={30} className="text-emerald-700" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              No Reviews Yet
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Customer reviews and ratings will appear here when customers
              start sharing their travel experiences.
            </p>

            <button
              onClick={fetchReviews}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        ) : (
          <>
            {/* Reviews Heading */}
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  All Customer Feedback
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {reviews.length} review{reviews.length !== 1 ? 's' : ''} found
                </p>
              </div>
            </div>

            {/* Review Cards */}
            <div className="grid gap-5 lg:grid-cols-2">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                >
                  {/* Customer Details */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-800">
                        {(review.customer?.name || 'C')
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-slate-900">
                          {review.customer?.name || 'Customer'}
                        </h3>

                        <p className="truncate text-sm text-slate-500">
                          {review.customer?.email || 'No email available'}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${
                        review.status === 'Published'
                          ? 'bg-green-50 text-green-700'
                          : 'bg-orange-50 text-orange-700'
                      }`}
                    >
                      {review.status || 'Unknown'}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={19}
                          className={
                            star <= Number(review.rating)
                              ? 'text-amber-400'
                              : 'text-slate-200'
                          }
                          fill={
                            star <= Number(review.rating)
                              ? 'currentColor'
                              : 'none'
                          }
                        />
                      ))}
                    </div>

                    <span className="text-sm font-bold text-slate-700">
                      {review.rating}/5
                    </span>
                  </div>

                  {/* Comment */}
                  <div className="mt-4 rounded-xl bg-slate-50 p-4">
                    <p className="text-sm leading-7 text-slate-700">
                      {review.comment || 'No comment provided.'}
                    </p>
                  </div>

                  {/* Package and Date */}
                  <div className="mt-5 space-y-3 border-b border-slate-100 pb-5">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Package size={16} className="shrink-0 text-emerald-700" />
                      <span className="font-medium text-slate-700">
                        Package:
                      </span>
                      <span className="truncate">
                        {review.travelPackage?.name || 'Unavailable'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays
                        size={16}
                        className="shrink-0 text-emerald-700"
                      />
                      <span>
                        {review.createdAt
                          ? new Date(review.createdAt).toLocaleDateString(
                              'en-IN',
                              {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              }
                            )
                          : 'Date unavailable'}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {review.status === 'Published' ? (
                      <button
                        onClick={() => updateStatus(review._id, 'Hidden')}
                        disabled={updatingId === review._id}
                        className="inline-flex items-center gap-2 rounded-xl bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-100 disabled:opacity-50"
                      >
                        {updatingId === review._id ? (
                          <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                          <EyeOff size={16} />
                        )}
                        Hide Review
                      </button>
                    ) : (
                      <button
                        onClick={() => updateStatus(review._id, 'Published')}
                        disabled={updatingId === review._id}
                        className="inline-flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-100 disabled:opacity-50"
                      >
                        {updatingId === review._id ? (
                          <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                          <Eye size={16} />
                        )}
                        Publish Review
                      </button>
                    )}

                    <button
                      onClick={() => deleteReview(review._id)}
                      disabled={deletingId === review._id}
                      className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                    >
                      {deletingId === review._id ? (
                        <LoaderCircle size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
