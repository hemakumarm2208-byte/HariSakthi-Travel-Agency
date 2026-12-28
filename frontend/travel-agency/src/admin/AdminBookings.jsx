
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  RefreshCw,
  Search,
  CalendarCheck,
  Clock,
  XCircle,
  CheckCircle,
  ClipboardList,
  Car,
  MapPin,
  Users,
  IndianRupee,
  Sparkles,
} from 'lucide-react'
import API_URL from '../services/api'

function AdminBookings() {
  const navigate = useNavigate()

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const fetchBookings = async () => {
    setLoading(true)
    setMessage('')

    try {
      const token = localStorage.getItem('adminToken')

      if (!token) {
        navigate('/admin/login')
        return
      }

      const response = await fetch(`${API_URL}/api/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load bookings')
      }

      setBookings(Array.isArray(data) ? data : data.data || [])
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const updateStatus = async (bookingId, status) => {
    try {
      setUpdatingId(bookingId)
      setMessage('')

      const token = localStorage.getItem('adminToken')

      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed')
      }

      setBookings((previous) =>
        previous.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status: data.booking.status }
            : booking
        )
      )
    } catch (error) {
      setMessage(error.message)
    } finally {
      setUpdatingId(null)
    }
  }

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        (booking.customer?.name || '').toLowerCase().includes(searchText) ||
        (booking.customer?.email || '').toLowerCase().includes(searchText) ||
        (booking.travelPackage?.name || '').toLowerCase().includes(searchText) ||
        (booking.vehicle?.name || booking.vehicleName || '')
          .toLowerCase()
          .includes(searchText) ||
        (booking.vehicle?.category || '').toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'All' || booking.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [bookings, search, statusFilter])

  const counts = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === 'Pending').length,
    confirmed: bookings.filter((b) => b.status === 'Confirmed').length,
    cancelled: bookings.filter((b) => b.status === 'Cancelled').length,
  }

  const getStatusStyle = (status) => {
    if (status === 'Confirmed') {
      return 'bg-green-100 text-green-700 border-green-200'
    }

    if (status === 'Cancelled') {
      return 'bg-red-100 text-red-700 border-red-200'
    }

    return 'bg-amber-100 text-amber-700 border-amber-200'
  }

  const summaryCards = [
    {
      title: 'Total Bookings',
      count: counts.total,
      icon: ClipboardList,
      color: 'bg-green-100 text-green-700',
      description: 'All customer bookings',
    },
    {
      title: 'Pending',
      count: counts.pending,
      icon: Clock,
      color: 'bg-amber-100 text-amber-700',
      description: 'Awaiting confirmation',
    },
    {
      title: 'Confirmed',
      count: counts.confirmed,
      icon: CheckCircle,
      color: 'bg-emerald-100 text-emerald-700',
      description: 'Successfully confirmed',
    },
    {
      title: 'Cancelled',
      count: counts.cancelled,
      icon: XCircle,
      color: 'bg-red-100 text-red-700',
      description: 'Cancelled bookings',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f6f9f6] p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-700">
            <Sparkles size={16} />
            Booking Management
          </div>

          <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
            Customer Bookings
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            View, track and manage all customer travel bookings.
          </p>
        </div>

        <button
          onClick={fetchBookings}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          Refresh Bookings
        </button>
      </div>

      {/* Error Message */}
      {message && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <XCircle size={20} />
          {message}
        </div>
      )}

      {/* Summary Cards */}
      {!loading && (
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card, index) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                className="group rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {card.title}
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-green-950">
                      {card.count}
                    </h2>
                  </div>

                  <div
                    className={`rounded-2xl p-4 transition group-hover:scale-110 ${card.color}`}
                  >
                    <Icon size={25} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-gray-400">
                  {card.description}
                </p>
              </div>
            )
          })}
        </div>
      )}

      {/* Search and Filter */}
      <div className="mb-6 rounded-2xl border border-green-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4">
          <h3 className="font-bold text-green-950">Find Bookings</h3>
          <p className="mt-1 text-sm text-gray-500">
            Search bookings or filter them by status.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={19}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, email, package or vehicle..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 md:min-w-52"
          >
            <option value="All">All Bookings</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Booking List */}
      <div className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-green-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-green-950">All Booking Records</h3>
            <p className="mt-1 text-sm text-gray-500">
              Manage customer booking details and status.
            </p>
          </div>

          {!loading && (
            <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
              {filteredBookings.length} Results
            </span>
          )}
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <RefreshCw className="mx-auto animate-spin text-green-700" size={32} />
            <p className="mt-4 text-sm text-gray-500">
              Loading bookings...
            </p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
              <CalendarCheck size={32} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-green-950">
              No bookings found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Customer bookings will appear here.
            </p>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Search className="mx-auto text-gray-400" size={36} />

            <h3 className="mt-4 text-lg font-bold text-green-950">
              No matching bookings
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or status filter.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setStatusFilter('All')
              }}
              className="mt-5 rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1250px] text-left">
              <thead className="bg-green-950 text-xs uppercase tracking-wider text-white">
                <tr>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Package</th>
                  <th className="px-5 py-4">Vehicle</th>
                  <th className="px-5 py-4">Travel Date</th>
                  <th className="px-5 py-4">Travelers</th>
                  <th className="px-5 py-4">Price / Trip</th>
                  <th className="px-5 py-4">Total Amount</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Update Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr
                    key={booking._id}
                    className="border-b border-gray-100 transition hover:bg-green-50/50"
                  >
                    {/* Customer */}
                    <td className="px-5 py-5">
                      <p className="font-semibold text-green-950">
                        {booking.customer?.name || 'Customer unavailable'}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {booking.customer?.email || '-'}
                      </p>
                    </td>

                    {/* Package */}
                    <td className="px-5 py-5">
                      <p className="font-semibold text-gray-800">
                        {booking.travelPackage?.name || 'Package unavailable'}
                      </p>

                      <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                        <MapPin size={13} />
                        {booking.travelPackage?.country || 'Location unavailable'}
                      </p>
                    </td>

                    {/* Vehicle */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-green-100 p-2 text-green-700">
                          <Car size={18} />
                        </div>

                        <div>
                          <p className="font-medium text-gray-800">
                            {booking.vehicle?.name || booking.vehicleName || 'N/A'}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {booking.vehicle?.category || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Travel Date */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <CalendarCheck size={16} className="text-green-700" />
                        {booking.travelDate
                          ? new Date(booking.travelDate).toLocaleDateString('en-IN')
                          : '-'}
                      </div>
                    </td>

                    {/* Travelers */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Users size={16} className="text-green-700" />
                        {booking.travelers || 0}
                      </div>
                    </td>

                    {/* Price per trip */}
                    <td className="px-5 py-5 font-semibold text-gray-700">
                      ₹
                      {Number(
                        booking.vehiclePrice ?? booking.totalAmount ?? 0
                      ).toLocaleString('en-IN')}
                    </td>

                    {/* Total Amount */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-1 font-bold text-green-800">
                        <IndianRupee size={15} />
                        {Number(booking.totalAmount || 0).toLocaleString('en-IN')}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-5">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(booking.status)}`}
                      >
                        {booking.status}
                      </span>
                    </td>

                    {/* Update Status */}
                    <td className="px-5 py-5">
                      <select
                        value={booking.status}
                        disabled={updatingId === booking._id}
                        onChange={(e) =>
                          updateStatus(booking._id, e.target.value)
                        }
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:opacity-50"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                      {updatingId === booking._id && (
                        <p className="mt-2 text-xs font-medium text-green-700">
                          Updating...
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {!loading && bookings.length > 0 && (
        <p className="mt-4 text-sm text-gray-500">
          Showing <span className="font-semibold text-green-800">{filteredBookings.length}</span> of{' '}
          <span className="font-semibold text-green-800">{bookings.length}</span> bookings
        </p>
      )}
    </div>
  )
}

export default AdminBookings
