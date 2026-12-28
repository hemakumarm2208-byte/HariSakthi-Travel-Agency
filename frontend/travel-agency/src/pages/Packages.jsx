
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  MapPin,
  Clock,
  IndianRupee,
  Compass,
  ArrowRight,
  X,
  SlidersHorizontal,
} from 'lucide-react'
import API_URL from '../services/api'

const PACKAGES_API = `${API_URL}/api/packages`

function Packages() {
  const [packages, setPackages] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchPackages = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(PACKAGES_API)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load packages')
      }

      setPackages(
        Array.isArray(data)
          ? data
          : Array.isArray(data.data)
            ? data.data
            : []
      )
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPackages()
  }, [])

  const filteredPackages = packages.filter((pack) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      (pack.name || '').toLowerCase().includes(searchText) ||
      (pack.country || '').toLowerCase().includes(searchText)

    const matchesCategory =
      category === 'All' || pack.category === category

    return matchesSearch && matchesCategory
  })

  const clearFilters = () => {
    setSearch('')
    setCategory('All')
  }

  // Get the lowest valid vehicle price
  const getStartingPrice = (vehiclePrices) => {
    if (!vehiclePrices || typeof vehiclePrices !== 'object') {
      return null
    }

    const prices = Object.values(vehiclePrices)
      .map((price) => Number(price))
      .filter((price) => Number.isFinite(price) && price > 0)

    return prices.length > 0 ? Math.min(...prices) : null
  }

  return (
    <div className="min-h-screen overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-green-950 px-5 py-20 text-center">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85"
          alt="Beautiful mountain destination"
          className="absolute inset-0 h-full w-full object-cover opacity-40 animate-slow-zoom"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-950/70 to-green-950/50" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium text-green-100 backdrop-blur-sm">
            <Compass size={17} />
            Explore With HarishSakthi
          </div>

          <h1 className="mt-6 animate-fade-up text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Find Your Perfect
            <span className="block text-green-300">
              Travel Package
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl animate-fade-up leading-8 text-white/80">
            Discover exciting destinations and choose a journey
            that creates memories for a lifetime.
          </p>
        </div>
      </section>

      {/* PACKAGES SECTION */}
      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:py-20">

        <div className="mb-9">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            Choose Your Journey
          </p>

          <h2 className="text-3xl font-bold text-green-950 sm:text-4xl">
            Our Travel Packages
          </h2>

          <p className="mt-3 text-gray-500">
            Find the right destination for your next adventure.
          </p>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="mb-10 rounded-2xl border border-green-100 bg-green-50/50 p-4 shadow-sm sm:p-5">

          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-green-950">
            <SlidersHorizontal size={18} className="text-green-700" />
            Find Your Package
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_230px]">

            <div className="flex min-h-14 items-center rounded-xl border-2 border-green-100 bg-white transition-all duration-300 focus-within:border-green-600 focus-within:shadow-md">
              <Search size={21} className="ml-4 shrink-0 text-green-700" />

              <input
                type="text"
                placeholder="Search package name or destination..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-14 w-full min-w-0 bg-transparent px-4 text-sm font-medium text-green-950 outline-none placeholder:text-gray-400"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  title="Clear search"
                  className="mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-800 transition-all duration-300 hover:rotate-90 hover:bg-red-100 hover:text-red-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-14 rounded-xl border-2 border-green-100 bg-white px-4 text-sm font-semibold text-green-950 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            >
              <option value="All">All Packages</option>
              <option value="Domestic">Domestic</option>
              <option value="International">International</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              Search by destination name or package name.
            </p>

            {(search || category !== 'All') && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-red-600 transition hover:text-red-700 hover:underline"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse rounded-2xl bg-green-50"
              />
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <p className="font-medium text-red-600">{error}</p>

            <button
              onClick={fetchPackages}
              className="mt-5 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-all hover:-translate-y-1 hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* PACKAGE RESULTS */}
        {!loading && !error && (
          <>
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-600">
                Showing{' '}
                <span className="font-bold text-green-800">
                  {filteredPackages.length}
                </span>{' '}
                of{' '}
                <span className="font-bold text-green-800">
                  {packages.length}
                </span>{' '}
                packages
              </p>
            </div>

            {filteredPackages.length === 0 ? (
              <div className="rounded-2xl border border-green-100 bg-green-50/50 py-16 text-center">
                <Search className="mx-auto text-green-700" size={42} />

                <h2 className="mt-4 text-2xl font-bold text-green-950">
                  No Packages Found
                </h2>

                <p className="mt-2 text-gray-500">
                  Try another destination or category.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-red-700"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                {filteredPackages.map((pack, index) => {
                  const startingPrice = getStartingPrice(pack.vehiclePrices)

                  return (
                    <div
                      key={pack._id}
                      className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-fade-up"
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      {/* IMAGE */}
                      <div className="relative h-56 overflow-hidden bg-green-50">
                        {pack.image ? (
                          <img
                            src={pack.image}
                            alt={pack.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-green-700">
                            <MapPin size={45} />
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-green-950/50 to-transparent opacity-70" />

                        <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-green-800 shadow-md">
                          {pack.category || 'Travel Package'}
                        </span>
                      </div>

                      {/* DETAILS */}
                      <div className="p-6">
                        <h2 className="text-xl font-bold text-green-950 transition-colors duration-300 group-hover:text-green-700">
                          {pack.name}
                        </h2>

                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-500">
                          <p className="flex items-center gap-2">
                            <MapPin size={16} className="text-green-700" />
                            {pack.country}
                          </p>

                          <p className="flex items-center gap-2">
                            <Clock size={16} className="text-green-700" />
                            {pack.duration}
                          </p>
                        </div>

                        {pack.description && (
                          <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-500">
                            {pack.description}
                          </p>
                        )}

                        {/* PRICE AND BOOKING */}
                        <div className="mt-6 flex items-center justify-between border-t border-green-100 pt-5">
                          <div>
                            <p className="text-xs text-gray-500">
                              {startingPrice !== null ? 'Starting from' : 'Pricing'}
                            </p>

                            {startingPrice !== null ? (
                              <p className="mt-1 flex items-center text-xl font-bold text-green-900">
                                <IndianRupee size={18} />
                                {startingPrice.toLocaleString('en-IN')}
                              </p>
                            ) : (
                              <p className="mt-1 text-sm font-semibold text-green-900">
                                Price on request
                              </p>
                            )}
                          </div>

                          <Link
                            to={`/booking/${pack._id}`}
                            className="group/btn inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
                          >
                            Book Now
                            <ArrowRight
                              size={16}
                              className="transition-transform duration-300 group-hover/btn:translate-x-1"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )
                })}

              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default Packages
