
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  RefreshCw,
  Users,
  Search,
  Mail,
  CalendarDays,
  UserRound,
  Sparkles,
  XCircle,
} from 'lucide-react'
import API_URL from '../services/api'

function AdminCustomers() {
  const navigate = useNavigate()

  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')

  const fetchCustomers = async () => {
    setLoading(true)
    setMessage('')

    try {
      const token = localStorage.getItem('adminToken')

      if (!token) {
        navigate('/admin/login')
        return
      }

      const response = await fetch(`${API_URL}/api/customers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load customers')
      }

      setCustomers(Array.isArray(data) ? data : data.data || [])
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCustomers()
  }, [])

  const filteredCustomers = useMemo(() => {
    const searchText = search.toLowerCase().trim()

    return customers.filter((customer) => {
      return (
        (customer.name || '').toLowerCase().includes(searchText) ||
        (customer.email || '').toLowerCase().includes(searchText)
      )
    })
  }, [customers, search])

  const getInitials = (name) => {
    if (!name) return 'C'

    return name
      .trim()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('')
  }

  const getRegisteredDate = (date) => {
    if (!date) return '-'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return '-'

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="min-h-screen bg-[#f6f9f6] p-4 sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-700">
            <Sparkles size={16} />
            Customer Management
          </div>

          <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
            Registered Customers
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            View and manage customers registered on your website.
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh Customers
        </button>
      </div>

      {/* Error Message */}
      {message && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <XCircle size={20} />
          {message}
        </div>
      )}

      {/* Summary Card */}
      <div className="mb-8 grid gap-5 sm:grid-cols-2">
        <div className="group rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Customers
              </p>

              <h2 className="mt-3 text-4xl font-bold text-green-950">
                {loading ? '...' : customers.length}
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Registered website customers
              </p>
            </div>

            <div className="rounded-2xl bg-green-100 p-4 text-green-700 transition group-hover:scale-110">
              <Users size={30} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Search Results
              </p>

              <h2 className="mt-3 text-4xl font-bold text-green-950">
                {loading ? '...' : filteredCustomers.length}
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Customers matching your search
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-100 p-4 text-emerald-700">
              <UserRound size={30} />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h3 className="font-bold text-green-950">Customer Directory</h3>
          <p className="mt-1 text-sm text-gray-500">
            Find customers using their name or email address.
          </p>
        </div>

        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={19}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer name or email..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
          />
        </div>
      </div>

      {/* Customer Table */}
      <div className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-green-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-green-950">
              All Customers
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Customer registration details.
            </p>
          </div>

          {!loading && (
            <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
              {filteredCustomers.length} Customers
            </span>
          )}
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <RefreshCw
              className="mx-auto animate-spin text-green-700"
              size={32}
            />

            <p className="mt-4 text-sm text-gray-500">
              Loading customers...
            </p>
          </div>
        ) : customers.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
              <Users size={32} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-green-950">
              No customers found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Registered customers will appear here.
            </p>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Search className="mx-auto text-gray-400" size={36} />

            <h3 className="mt-4 text-lg font-bold text-green-950">
              No matching customers
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another name or email address.
            </p>

            <button
              onClick={() => setSearch('')}
              className="mt-5 rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-green-950 text-xs uppercase tracking-wider text-white">
                <tr>
                  <th className="px-5 py-4">S.No</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Email Address</th>
                  <th className="px-5 py-4">Registered Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer, index) => (
                  <tr
                    key={customer._id}
                    className="border-b border-gray-100 transition hover:bg-green-50/50"
                  >
                    <td className="px-5 py-5 text-sm font-medium text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800">
                          {getInitials(customer.name)}
                        </div>

                        <div>
                          <p className="font-semibold text-green-950">
                            {customer.name || 'Customer'}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Registered Customer
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={16} className="shrink-0 text-green-700" />
                        {customer.email || '-'}
                      </div>
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CalendarDays
                          size={16}
                          className="shrink-0 text-green-700"
                        />

                        {getRegisteredDate(customer.createdAt)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {!loading && customers.length > 0 && (
        <p className="mt-4 text-sm text-gray-500">
          Showing{' '}
          <span className="font-semibold text-green-800">
            {filteredCustomers.length}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-green-800">
            {customers.length}
          </span>{' '}
          customers
        </p>
      )}
    </div>
  )
}

export default AdminCustomers
