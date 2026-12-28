
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ShieldCheck,
  Headphones,
  Wallet,
  Globe,
  Users,
  Wind,
  Car,
  Bus,
  MapPin,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import API_URL from '../services/api'
import Hero from '../components/Hero'
import DestinationCard from '../components/DestinationCard'
import PackageCard from '../components/PackageCard'

const benefits = [
  {
    icon: Wallet,
    title: 'Best Price',
    description: 'Enjoy carefully planned trips at competitive prices.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Travel',
    description: 'Travel with confidence and dependable support.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our team is here to help throughout your journey.',
  },
  {
    icon: Globe,
    title: 'Great Destinations',
    description: 'Explore amazing destinations around the world.',
  },
]

const getArray = (data, key) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.[key])) return data[key]
  if (Array.isArray(data?.data)) return data.data
  return []
}

export default function Home() {
  const [packages, setPackages] = useState([])
  const [vehicles, setVehicles] = useState([])
  const [reviews, setReviews] = useState([])
  const [loadingPackages, setLoadingPackages] = useState(true)
  const [loadingReviews, setLoadingReviews] = useState(true)

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [packageResponse, vehicleResponse] = await Promise.all([
          fetch(`${API_URL}/api/packages`),
          fetch(`${API_URL}/api/vehicles`),
        ])

        if (packageResponse.ok) {
          const packageData = await packageResponse.json()
          setPackages(getArray(packageData, 'packages'))
        }

        if (vehicleResponse.ok) {
          const vehicleData = await vehicleResponse.json()
          setVehicles(getArray(vehicleData, 'vehicles').slice(0, 3))
        }
      } catch (error) {
        console.error('Home Data Error:', error)
      } finally {
        setLoadingPackages(false)
      }
    }

    fetchHomeData()
  }, [])

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(`${API_URL}/api/reviews`)

        if (response.ok) {
          const data = await response.json()
          setReviews(getArray(data, 'reviews'))
        }
      } catch (error) {
        console.error('Reviews Error:', error)
      } finally {
        setLoadingReviews(false)
      }
    }

    fetchReviews()
  }, [])

  const destinations = packages.reduce((result, pack) => {
    const country = pack.country?.trim()

    if (
      country &&
      !result.some((destination) => destination.country === country)
    ) {
      result.push({
        name: country,
        country,
        image: pack.image || '',
      })
    }

    return result
  }, []).slice(0, 3)

  const featuredPackages = packages.slice(0, 3)

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + Number(review.rating || 0),
            0
          ) / reviews.length
        ).toFixed(1)
      : '0.0'

  const getVehicleIcon = (category) => {
    if (category === 'Bus') return <Bus size={18} />
    if (category === 'Van') return <Users size={18} />
    return <Car size={18} />
  }

  return (
    <div className="home-page overflow-hidden bg-white">
      <Hero />

      {/* Popular Destinations */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:py-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 animate-fade-up">
          <div>
            <p className="text-sm font-bold tracking-[3px] text-green-700">
              EXPLORE THE WORLD
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-green-950 sm:text-4xl">
              Popular Destinations
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
              Discover beautiful places and plan your next adventure.
            </p>
          </div>

          <Link
            to="/destinations"
            className="group inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
          >
            Explore All
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {loadingPackages ? (
          <p className="py-8 text-center text-gray-500">
            Loading destinations...
          </p>
        ) : destinations.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {destinations.map((destination) => (
              <div
                key={destination.country}
                className="transition-all duration-500 hover:-translate-y-2"
              >
                <DestinationCard destination={destination} />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-green-100 bg-green-50 py-10 text-center">
            <MapPin className="mx-auto text-green-700" size={35} />
            <p className="mt-3 text-gray-600">
              No destinations available yet.
            </p>
          </div>
        )}
      </section>

      {/* Featured Packages */}
      <section className="bg-green-50/60 px-5 py-12 sm:px-6 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 animate-fade-up">
            <div>
              <p className="text-sm font-bold tracking-[3px] text-green-700">
                HANDPICKED FOR YOU
              </p>
              <h2 className="mt-2 text-3xl font-bold text-green-950 sm:text-4xl">
                Featured Packages
              </h2>
              <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                Find your perfect holiday with our travel packages.
              </p>
            </div>

            <Link
              to="/packages"
              className="group inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
            >
              All Packages
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {loadingPackages ? (
            <p className="py-8 text-center text-gray-500">
              Loading packages...
            </p>
          ) : featuredPackages.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPackages.map((pack) => (
                <div
                  key={pack._id}
                  className="transition-all duration-500 hover:-translate-y-2"
                >
                  <PackageCard pack={pack} />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white py-10 text-center">
              <p className="text-gray-600">
                No travel packages available yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Vehicles */}
      {vehicles.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:py-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 animate-fade-up">
            <div>
              <p className="text-sm font-bold tracking-[3px] text-green-700">
                COMFORTABLE JOURNEYS
              </p>
              <h2 className="mt-2 text-3xl font-bold text-green-950 sm:text-4xl">
                Our Travel Vehicles
              </h2>
              <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                Choose comfortable vehicles for your next journey.
              </p>
            </div>

            <Link
              to="/vehicles"
              className="group inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
            >
              View All Vehicles
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <div
                key={vehicle._id}
                style={{ animationDelay: `${index * 150}ms` }}
                className="group animate-fade-up overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100 sm:h-60">
                  {vehicle.images?.length > 0 ? (
                    <img
                      src={vehicle.images[0].url}
                      alt={vehicle.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      <Car size={45} />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-900 shadow-md transition-transform duration-300 group-hover:scale-105">
                    {getVehicleIcon(vehicle.category)}
                    {vehicle.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-green-950 transition-colors duration-300 group-hover:text-green-700">
                    {vehicle.name}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
                    {vehicle.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-4 border-t border-gray-100 pt-5 text-sm text-gray-700">
                    {vehicle.seatingCapacity && (
                      <span className="flex items-center gap-2">
                        <Users size={17} className="text-green-700" />
                        {vehicle.seatingCapacity} Seats
                      </span>
                    )}

                    {vehicle.airConditioned &&
                      vehicle.airConditioned !== 'Not specified' && (
                        <span className="flex items-center gap-2">
                          <Wind size={17} className="text-green-700" />
                          {vehicle.airConditioned}
                        </span>
                      )}
                  </div>

                  <Link
                    to="/vehicles"
                    className="group/link mt-6 inline-flex items-center gap-2 font-semibold text-red-600 transition-colors hover:text-red-700"
                  >
                    View Details
                    <ArrowRight size={17} className="transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="relative overflow-hidden bg-green-950 px-5 py-12 sm:px-6 sm:py-14 lg:py-16">
        <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-green-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-green-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center animate-fade-up">
            <p className="text-sm font-bold tracking-[3px] text-green-300">
              WHY CHOOSE US
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              Travel with Confidence
            </h2>
            <p className="mt-3 text-sm leading-7 text-green-100/75 sm:text-base">
              We make every journey comfortable, memorable and hassle-free.
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.title}
                  style={{ animationDelay: `${index * 150}ms` }}
                  className="group animate-fade-up rounded-2xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:border-green-400/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-green-900/40"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-400/15 text-green-300 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-green-400 group-hover:text-green-950">
                    <Icon size={29} className="transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white transition-colors duration-300 group-hover:text-green-300">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-green-100/70">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-white px-5 py-12 sm:px-6 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center animate-fade-up">
            <p className="text-sm font-bold tracking-[3px] text-green-700">
              CUSTOMER EXPERIENCES
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-950 sm:text-4xl md:text-5xl">
              What Our Customers Say
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
              Real feedback from customers who travelled with us.
            </p>
          </div>

          {loadingReviews ? (
            <p className="py-10 text-center text-gray-500">
              Loading customer reviews...
            </p>
          ) : reviews.length > 0 ? (
            <>
              <div className="mt-6 text-center animate-fade-up">
                <p className="text-3xl font-bold text-green-900">
                  {averageRating} / 5
                </p>
                <div className="mt-2 flex justify-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Based on {reviews.length} customer reviews
                </p>
              </div>

              <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.slice(0, 6).map((review, index) => (
                  <div
                    key={review._id}
                    style={{ animationDelay: `${index * 120}ms` }}
                    className="animate-fade-up rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-green-100 hover:shadow-xl"
                  >
                    <div className="flex gap-1 text-yellow-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={19}
                          fill={star <= review.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      "{review.comment}"
                    </p>

                    <div className="mt-5 border-t border-gray-100 pt-4">
                      <h3 className="font-bold text-green-950">
                        {review.customer?.name || 'Customer'}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {review.travelPackage?.name || 'Travel Package'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-8 rounded-2xl border border-green-100 bg-green-50 py-10 text-center">
              <Star className="mx-auto text-green-700" size={35} />
              <p className="mt-3 font-semibold text-gray-700">
                No customer reviews yet.
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Be the first to share your travel experience!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-5 py-12 sm:px-6 sm:py-14 lg:py-16">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-green-950 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-14 md:px-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-green-700/30 blur-3xl animate-gentle-pulse" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />

          <div className="relative animate-fade-up">
            <p className="text-sm font-bold tracking-[3px] text-green-300">
              YOUR NEXT ADVENTURE AWAITS
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Ready to Explore the World?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
              Let us help you plan a journey filled with beautiful places
              and unforgettable memories.
            </p>
            <Link
              to="/packages"
              className="group mt-7 inline-flex items-center gap-3 rounded-lg bg-red-600 px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl sm:px-8 sm:text-base"
            >
              Explore Packages
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
