
import { useEffect, useState } from 'react'
import {
  Car,
  Bus,
  Users,
  Wind,
  Search,
  ImageIcon,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  SlidersHorizontal,
} from 'lucide-react'
import API_URL from '../services/api'

const categories = ['All', 'Car', 'Van', 'Bus']

function Vehicles() {
  const [vehicles, setVehicles] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch(`${API_URL}/api/vehicles`)

        if (!response.ok) {
          throw new Error('Failed to load vehicles')
        }

        const data = await response.json()

        const vehicleList = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
            ? data.data
            : []

        setVehicles(vehicleList)
      } catch (err) {
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    fetchVehicles()
  }, [])

  const filteredVehicles =
    activeCategory === 'All'
      ? vehicles
      : vehicles.filter(
          (vehicle) => vehicle.category === activeCategory
        )

  const getCategoryIcon = (category) => {
    if (category === 'Bus') return <Bus size={19} />
    if (category === 'Van') return <Users size={19} />
    return <Car size={19} />
  }

  return (
    <div className="min-h-screen overflow-hidden bg-white">

      {/* Hero Section */}
      <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-green-950 px-5 py-20 text-center sm:px-6">
        <img
          src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1800&q=85"
          alt="Comfortable travel vehicle"
          className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-950/75 to-green-950/50" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="mb-5 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-green-100 backdrop-blur-md">
            <Car size={17} />
            Travel in Comfort
          </div>

          <h1 className="animate-fade-up text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
            Choose Your
            <span className="block text-green-300">
              Perfect Ride
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl animate-fade-up leading-8 text-white/80 [animation-delay:200ms]">
            Explore our range of comfortable vehicles and find
            the perfect travel companion for your journey.
          </p>

          <div className="mt-8 flex animate-fade-up flex-wrap justify-center gap-6 text-sm text-white/90 [animation-delay:400ms]">
            <span className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-green-300" />
              Comfortable Travel
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={18} className="text-green-300" />
              Multiple Options
            </span>
          </div>
        </div>
      </section>

      {/* Vehicle Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
            <Sparkles size={16} />
            Our Travel Fleet
          </div>

          <h2 className="mt-5 text-3xl font-extrabold text-green-950 sm:text-4xl">
            Vehicles for Every Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-500">
            From comfortable cars to spacious buses, choose the
            vehicle that suits your travel needs.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 rounded-2xl border border-green-100 bg-green-50/70 p-5">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm font-bold text-green-900">
            <SlidersHorizontal size={18} />
            Choose Vehicle Category
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 ${
                  activeCategory === category
                    ? 'bg-green-800 text-white shadow-lg'
                    : 'border border-green-100 bg-white text-green-900 hover:border-green-600 hover:shadow-md'
                }`}
              >
                {category === 'All'
                  ? <Car size={18} />
                  : getCategoryIcon(category)}

                {category === 'All' ? 'All Vehicles' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        {!loading && !error && vehicles.length > 0 && (
          <div className="mb-7 flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Showing{' '}
              <span className="font-bold text-green-800">
                {filteredVehicles.length}
              </span>{' '}
              {filteredVehicles.length === 1 ? 'vehicle' : 'vehicles'}
            </p>

            <p className="text-xs font-medium text-gray-400">
              {activeCategory === 'All' ? 'All Categories' : activeCategory}
            </p>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
              >
                <div className="h-60 animate-pulse bg-green-50" />

                <div className="space-y-4 p-6">
                  <div className="h-6 w-2/3 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-700">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredVehicles.length === 0 && (
          <div className="rounded-3xl border border-green-100 bg-green-50/50 px-5 py-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-green-700 shadow-sm">
              <Search size={35} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-green-950">
              No Vehicles Found
            </h2>

            <p className="mt-3 text-gray-500">
              {vehicles.length === 0
                ? 'Vehicles will appear here once they are added.'
                : 'No vehicles available in this category.'}
            </p>

            {activeCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                View All Vehicles
              </button>
            )}
          </div>
        )}

        {/* Vehicle Cards */}
        {!loading && !error && filteredVehicles.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVehicles.map((vehicle, index) => (
              <div
                key={vehicle._id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-green-200 hover:shadow-2xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Vehicle Image */}
                <div className="relative h-60 overflow-hidden bg-green-50">
                  {vehicle.images?.length > 0 ? (
                    <img
                      src={vehicle.images[0].url}
                      alt={vehicle.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center text-green-400 transition-transform duration-500 group-hover:scale-110">
                      <ImageIcon size={48} />
                      <p className="mt-3 text-sm">No image available</p>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-800 shadow-lg transition-transform duration-300 group-hover:scale-105">
                    {getCategoryIcon(vehicle.category)}
                    {vehicle.category}
                  </span>

                  {vehicle.images?.length > 1 && (
                    <span className="absolute bottom-4 right-4 rounded-full bg-green-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      {vehicle.images.length} Photos
                    </span>
                  )}
                </div>

                {/* Vehicle Details */}
                <div className="p-6">
                  <h2 className="text-xl font-extrabold text-green-950 transition-colors duration-300 group-hover:text-green-700">
                    {vehicle.name}
                  </h2>

                  <p className="mt-3 line-clamp-3 min-h-[72px] text-sm leading-6 text-gray-500">
                    {vehicle.description || 'Comfortable vehicle for your journey.'}
                  </p>

                  {/* Specifications */}
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                    {vehicle.seatingCapacity && (
                      <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-900">
                        <Users size={17} className="text-green-700" />
                        {vehicle.seatingCapacity} Seats
                      </div>
                    )}

                    {vehicle.airConditioned &&
                      vehicle.airConditioned !== 'Not specified' && (
                        <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-900">
                          <Wind size={17} className="text-green-700" />
                          {vehicle.airConditioned}
                        </div>
                      )}
                  </div>

                  {/* Facilities */}
                  {vehicle.facilities?.length > 0 && (
                    <div className="mt-6">
                      <h3 className="mb-3 text-sm font-bold text-green-950">
                        Available Facilities
                      </h3>

                      <div className="flex flex-wrap gap-2">
                        {vehicle.facilities.map((facility, facilityIndex) => (
                          <span
                            key={facilityIndex}
                            className="rounded-full border border-green-100 bg-green-50 px-3 py-1.5 text-xs font-medium text-green-800 transition-colors hover:bg-green-100"
                          >
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Photo Count */}
                  {vehicle.images?.length > 1 && (
                    <p className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs font-medium text-gray-500">
                      <ImageIcon size={15} className="text-green-700" />
                      + {vehicle.images.length - 1} more photos available
                    </p>
                  )}

                  {/* Bottom Label */}
                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="text-sm font-semibold text-green-800">
                      Travel Comfort
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-800 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="bg-green-50 px-5 py-14 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-extrabold text-green-950 sm:text-3xl">
            Ready to Plan Your Journey?
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Explore our travel packages and choose the right journey for you.
          </p>

          <a
            href="/packages"
            className="group mt-7 inline-flex items-center gap-3 rounded-xl bg-red-600 px-7 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl"
          >
            Explore Packages
            <ArrowRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </a>
        </div>
      </section>
    </div>
  )
}

export default Vehicles
