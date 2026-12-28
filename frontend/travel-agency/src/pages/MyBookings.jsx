
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  MapPin,
  Users,
  XCircle,
  RefreshCw,
  Star,
  Car,
  IndianRupee,
  Clock,
  ArrowRight,
  Plane,
  ShieldCheck,
  Ticket,
  CheckCircle,
  Sparkles,
} from 'lucide-react'
import API_URL from '../services/api'

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeReview, setActiveReview] = useState(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const token = localStorage.getItem('customerToken')

  const fetchBookings = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_URL}/api/bookings/my-bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load bookings')
      }

      setBookings(Array.isArray(data) ? data : data.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_URL}/api/reviews/my-reviews`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()

      if (response.ok) {
        setReviews(Array.isArray(data) ? data : data.data || [])
      }
    } catch (err) {
      console.error('Unable to load reviews:', err)
    }
  }

  const refreshData = async () => {
    await Promise.all([fetchBookings(), fetchReviews()])
  }

  useEffect(() => {
    refreshData()
  }, [])

  const handleCancel = async (bookingId) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (!confirmCancel) return

    try {
      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}/cancel`,
        {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${token}` },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Cancellation failed')
      }

      alert('Booking cancelled successfully!')
      fetchBookings()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleReviewSubmit = async (bookingId) => {
    if (!comment.trim()) {
      alert('Please enter your review')
      return
    }

    try {
      setSubmitting(true)

      const response = await fetch(`${API_URL}/api/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookingId, rating, comment }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit review')
      }

      alert('Review submitted successfully!')
      setActiveReview(null)
      setRating(5)
      setComment('')

      await fetchReviews()
    } catch (err) {
      alert(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-100 border-t-green-700" />
          <p className="mt-4 font-semibold text-green-900">
            Loading your bookings...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/60 via-white to-white px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div className="animate-fade-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-800 shadow-sm">
              <Sparkles size={16} className="text-green-600" />
              Your Travel Dashboard
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-green-950 sm:text-5xl">
              My <span className="text-green-700">Bookings</span>
            </h1>

            <p className="mt-3 text-base text-gray-500">
              All your journeys, bookings and travel experiences in one place.
            </p>
          </div>

          <button
            onClick={refreshData}
            className="group flex items-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-3 font-semibold text-green-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-400 hover:bg-green-50 hover:shadow-md"
          >
            <RefreshCw size={18} className="transition-transform duration-500 group-hover:rotate-180" />
            Refresh
          </button>
        </div>

        {/* Summary Cards */}
        {!error && bookings.length > 0 && (
          <div className="mb-10 grid gap-5 sm:grid-cols-3">
            <div className="group rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Bookings</p>
                  <p className="mt-2 text-3xl font-extrabold text-green-950">
                    {bookings.length}
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Ticket size={27} />
                </div>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-green-100">
                <div className="h-full w-full rounded-full bg-green-600" />
              </div>
            </div>

            <div className="group rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Confirmed Trips</p>
                  <p className="mt-2 text-3xl font-extrabold text-green-800">
                    {bookings.filter((b) => b.status === 'Confirmed').length}
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <CheckCircle size={27} />
                </div>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-green-100">
                <div className="h-full w-full rounded-full bg-green-600" />
              </div>
            </div>

            <div className="group rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Cancelled Trips</p>
                  <p className="mt-2 text-3xl font-extrabold text-red-600">
                    {bookings.filter((b) => b.status === 'Cancelled').length}
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <XCircle size={27} />
                </div>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-red-100">
                <div className="h-full w-full rounded-full bg-red-500" />
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!error && bookings.length === 0 ? (
          <div className="overflow-hidden rounded-3xl border border-green-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-24 w-24 animate-float items-center justify-center rounded-3xl bg-green-100 text-green-800">
              <Plane size={42} />
            </div>

            <h2 className="mt-7 text-2xl font-bold text-green-950">
              No Bookings Yet!
            </h2>

            <p className="mx-auto mt-3 max-w-md leading-7 text-gray-500">
              Your next adventure is waiting. Explore our travel packages and
              plan your memorable journey with us.
            </p>

            <Link
              to="/packages"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-600 px-7 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
            >
              Explore Packages
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-7 md:grid-cols-2">
            {bookings.map((booking, index) => {
              const existingReview = reviews.find(
                (review) =>
                  review.booking === booking._id ||
                  review.booking?._id === booking._id
              )

              const tripCompleted =
                new Date(booking.travelDate) < new Date()

              const canReview =
                booking.status === 'Confirmed' &&
                tripCompleted &&
                !existingReview

              const statusStyle =
                booking.status === 'Confirmed'
                  ? 'bg-green-100 text-green-800 border-green-200'
                  : booking.status === 'Cancelled'
                  ? 'bg-red-50 text-red-600 border-red-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'

              return (
                <div
                  key={booking._id}
                  style={{ animationDelay: `${index * 120}ms` }}
                  className="animate-fade-up group overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                >
                  {/* Package Header */}
                  <div className="relative overflow-hidden border-b border-green-100 bg-gradient-to-br from-green-100 via-green-50 to-white p-6">
                    <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-green-200/40 blur-2xl transition-transform duration-700 group-hover:scale-150" />

                    <div className="relative flex items-start justify-between gap-3">
                      <div>
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green-700">
                          <Plane size={14} />
                          Travel Package
                        </p>

                        <h2 className="text-xl font-extrabold text-green-950 sm:text-2xl">
                          {booking.travelPackage?.name || 'Package unavailable'}
                        </h2>

                        <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                          <MapPin size={16} className="text-green-700" />
                          {booking.travelPackage?.country || 'Destination unavailable'}
                        </p>
                      </div>

                      <span className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold ${statusStyle}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-5 p-5 sm:p-6">

                    {/* Trip Information */}
                    <div>
                      <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-green-950">
                        <CalendarDays size={19} className="text-green-700" />
                        Trip Information
                      </h3>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-green-100 bg-green-50/60 p-4 transition-colors hover:bg-green-100/60">
                          <CalendarDays size={20} className="text-green-700" />
                          <p className="mt-3 text-xs font-medium text-gray-500">Travel Date</p>
                          <p className="mt-1 text-sm font-bold text-gray-800">
                            {new Date(booking.travelDate).toLocaleDateString('en-IN')}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-green-100 bg-green-50/60 p-4 transition-colors hover:bg-green-100/60">
                          <Users size={20} className="text-green-700" />
                          <p className="mt-3 text-xs font-medium text-gray-500">Travelers</p>
                          <p className="mt-1 text-sm font-bold text-gray-800">
                            {booking.travelers} People
                          </p>
                        </div>

                        <div className="col-span-2 rounded-2xl border border-green-100 bg-green-50/60 p-4 transition-colors hover:bg-green-100/60">
                          <div className="flex items-center gap-2">
                            <Clock size={19} className="text-green-700" />
                            <span className="text-xs font-medium text-gray-500">Trip Duration</span>
                          </div>
                          <p className="mt-2 font-bold text-gray-800">
                            {booking.travelPackage?.duration || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Vehicle Details */}
                    <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                      <h3 className="mb-4 flex items-center gap-2 font-bold text-green-950">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-100 text-green-700">
                          <Car size={19} />
                        </div>
                        Selected Vehicle
                      </h3>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Vehicle Name</p>
                          <p className="mt-1 font-bold text-gray-800">
                            {booking.vehicle?.name || booking.vehicleName || 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Vehicle Category</p>
                          <p className="mt-1 font-bold text-gray-800">
                            {booking.vehicle?.category || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Payment Details */}
                    <div className="relative overflow-hidden rounded-2xl border border-green-200 bg-gradient-to-br from-green-100 to-green-50 p-5">
                      <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-green-200/50 blur-2xl" />

                      <div className="relative">
                        <h3 className="mb-5 flex items-center gap-2 font-bold text-green-950">
                          <IndianRupee size={20} className="text-green-700" />
                          Payment Summary
                        </h3>

                        <div className="flex items-center justify-between gap-3 text-sm text-gray-600">
                          <span>Package Amount (Per Trip)</span>
                          <span className="font-semibold text-gray-800">
                            ₹{Number(booking.vehiclePrice ?? booking.totalAmount).toLocaleString('en-IN')}
                          </span>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-green-200 pt-4">
                          <span className="font-bold text-green-950">Total Amount</span>
                          <span className="text-2xl font-extrabold text-green-800">
                            ₹{Number(booking.totalAmount || 0).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Cancel Booking */}
                    {booking.status === 'Pending' && (
                      <button
                        onClick={() => handleCancel(booking._id)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
                      >
                        <XCircle size={18} />
                        Cancel Booking
                      </button>
                    )}

                    {/* Existing Review */}
                    {existingReview && (
                      <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                        <p className="flex items-center gap-2 font-bold text-green-950">
                          <Star size={18} className="text-yellow-500" />
                          Your Review
                        </p>

                        <div className="mt-3 flex gap-1 text-yellow-500">
                          {Array.from(
                            { length: existingReview.rating },
                            (_, index) => (
                              <Star key={index} size={19} fill="currentColor" />
                            )
                          )}
                        </div>

                        <p className="mt-3 text-sm leading-7 text-gray-600">
                          {existingReview.comment}
                        </p>
                      </div>
                    )}

                    {/* Write Review */}
                    {canReview && (
                      <div>
                        {activeReview === booking._id ? (
                          <div className="rounded-2xl border border-green-200 bg-green-50/70 p-5">
                            <h3 className="font-bold text-green-950">Rate Your Trip</h3>

                            <p className="mt-1 text-sm text-gray-500">
                              How was your travel experience?
                            </p>

                            <div className="mt-4 flex gap-2">
                              {[1, 2, 3, 4, 5].map((value) => (
                                <button
                                  key={value}
                                  type="button"
                                  onClick={() => setRating(value)}
                                  className="transition-transform duration-200 hover:scale-125"
                                  aria-label={`Rate ${value} stars`}
                                >
                                  <Star
                                    size={28}
                                    className={value <= rating ? 'text-yellow-500' : 'text-gray-300'}
                                    fill={value <= rating ? 'currentColor' : 'none'}
                                  />
                                </button>
                              ))}
                            </div>

                            <textarea
                              value={comment}
                              onChange={(e) => setComment(e.target.value)}
                              placeholder="Share your travel experience..."
                              rows={4}
                              maxLength={1000}
                              className="mt-4 w-full rounded-xl border border-green-200 bg-white p-4 text-sm text-gray-800 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />

                            <div className="mt-4 flex flex-wrap gap-3">
                              <button
                                onClick={() => handleReviewSubmit(booking._id)}
                                disabled={submitting}
                                className="flex-1 rounded-xl bg-red-600 py-3 font-bold text-white transition-all hover:bg-red-700 disabled:opacity-50"
                              >
                                {submitting ? 'Submitting...' : 'Submit Review'}
                              </button>

                              <button
                                onClick={() => setActiveReview(null)}
                                className="rounded-xl border border-green-200 bg-white px-5 py-3 font-semibold text-green-800 transition hover:bg-green-50"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setActiveReview(booking._id)
                              setRating(5)
                              setComment('')
                            }}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
                          >
                            <Star size={18} />
                            Write a Review
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center gap-2 border-t border-green-100 bg-green-50/60 px-6 py-4 text-xs font-medium text-gray-500">
                    <ShieldCheck size={17} className="text-green-700" />
                    Your booking details are securely managed.
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBookings
