
import { useEffect, useState } from 'react'
import { MapPin, ArrowRight, Compass } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import API_URL from '../services/api'

export default function Destinations() {
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await fetch(`${API_URL}/api/packages`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error('Unable to load destinations')
        }

        const packages = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
            ? data.data
            : []

        const uniqueDestinations = Object.values(
          packages.reduce((acc, pack) => {
            const country = pack.country?.trim()
            if (!country) return acc

            if (!acc[country]) {
              acc[country] = {
                country,
                image: pack.image,
                packages: [],
              }
            }

            acc[country].packages.push(pack)

            if (!acc[country].image && pack.image) {
              acc[country].image = pack.image
            }

            return acc
          }, {})
        )

        setDestinations(uniqueDestinations)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchDestinations()
  }, [])

  return (
    <div className="min-h-screen overflow-hidden bg-white">

      {/* Hero Section */}
      <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-green-950 px-5 py-20 text-center">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85"
          alt="Beautiful travel destination"
          className="absolute inset-0 h-full w-full object-cover opacity-40 animate-slow-zoom"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-950/70 to-green-950/50" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium text-green-100 backdrop-blur-sm">
            <Compass size={17} />
            Discover The World
          </div>

          <h1 className="mt-6 animate-fade-up text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Explore Amazing
            <span className="block text-green-300">Destinations</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl animate-fade-up text-base leading-8 text-white/80 sm:text-lg">
            Discover beautiful places, explore exciting journeys
            and create unforgettable memories with HariShakthi.
          </p>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">

        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            Find Your Next Journey
          </p>

          <h2 className="text-3xl font-bold text-green-950 sm:text-4xl">
            Popular Destinations
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-gray-500">
            Explore our available destinations and choose the perfect
            travel experience for your next adventure.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[420px] animate-pulse overflow-hidden rounded-2xl bg-green-50"
              />
            ))}
          </div>
        ) : destinations.length === 0 ? (
          <div className="rounded-2xl border border-green-100 bg-green-50/50 px-6 py-14 text-center">
            <MapPin className="mx-auto text-green-700" size={42} />

            <h3 className="mt-4 text-xl font-bold text-green-950">
              No Destinations Available
            </h3>

            <p className="mt-2 text-gray-500">
              New destinations will appear here when packages are added.
            </p>

            <button
              onClick={() => navigate('/packages')}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700"
            >
              View Packages <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination, index) => (
              <div
                key={destination.country}
                className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden bg-green-50">
                  {destination.image ? (
                    <img
                      src={destination.image}
                      alt={destination.country}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-green-700">
                      <MapPin size={42} />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 via-transparent to-transparent opacity-70" />

                  <div className="absolute bottom-4 left-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-green-900 shadow-md">
                    <MapPin size={16} className="text-green-700" />
                    {destination.packages.length} Packages
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-green-950 transition-colors duration-300 group-hover:text-green-700">
                    {destination.country}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Explore exciting travel experiences and beautiful places.
                  </p>

                  <button
                    onClick={() => navigate('/packages')}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
                  >
                    Explore Packages
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
