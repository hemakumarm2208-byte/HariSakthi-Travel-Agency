
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Bus,
  Users,
  CalendarDays,
  CheckCircle,
  MapPin,
  Clock,
  ShieldCheck,
  IndianRupee,
  AlertCircle,
} from 'lucide-react'
import API_URL from '../services/api'

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [pack, setPack] = useState(null)
  const [vehicles, setVehicles] = useState([])
  const [travelDate, setTravelDate] = useState('')
  const [travelers, setTravelers] = useState(1)
  const [selectedVehicleId, setSelectedVehicleId] = useState('')
  const [availability, setAvailability] = useState(null)

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [vehicleLoading, setVehicleLoading] = useState(false)
  const [pageLoading, setPageLoading] = useState(true)

  const token = localStorage.getItem('customerToken')

  // Tomorrow's date
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)

  const minDate = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, '0'),
    String(tomorrow.getDate()).padStart(2, '0'),
  ].join('-')

  // Fetch package and vehicles
  useEffect(() => {
    const fetchData = async () => {
      try {
        setPageLoading(true)

        const [packageResponse, vehicleResponse] = await Promise.all([
          fetch(`${API_URL}/api/packages/${id}`),
          fetch(`${API_URL}/api/vehicles`),
        ])

        const packageData = await packageResponse.json()
        const vehicleData = await vehicleResponse.json()

        if (!packageResponse.ok) {
          throw new Error(packageData.message || 'Package not found')
        }

        if (!vehicleResponse.ok) {
          throw new Error(vehicleData.message || 'Failed to fetch vehicles')
        }

        setPack(packageData)
        setVehicles(Array.isArray(vehicleData) ? vehicleData : [])
      } catch (error) {
        setMessage(error.message)
      } finally {
        setPageLoading(false)
      }
    }

    fetchData()
  }, [id])

  // Check vehicle availability
  useEffect(() => {
    setAvailability(null)

    if (!selectedVehicleId || !travelDate || !token) {
      return
    }

    let cancelled = false

    const fetchAvailability = async () => {
      setVehicleLoading(true)

      try {
        const params = new URLSearchParams({
          vehicleId: selectedVehicleId,
          travelDate,
        })

        const response = await fetch(
          `${API_URL}/api/bookings/availability?${params}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to check availability')
        }

        if (!cancelled) {
          setAvailability(data)
        }
      } catch (error) {
        if (!cancelled) {
          setMessage(error.message)
        }
      } finally {
        if (!cancelled) {
          setVehicleLoading(false)
        }
      }
    }

    fetchAvailability()

    return () => {
      cancelled = true
    }
  }, [selectedVehicleId, travelDate, token])

  const selectedVehicle = vehicles.find(
    (vehicle) => vehicle._id === selectedVehicleId
  )

  // Vehicle category price
  const getVehiclePackagePrice = (category) => {
    if (!pack?.vehiclePrices) return 0

    const priceKeys = {
      Car: 'car',
      Van: 'van',
      Bus: 'bus',
      'Tempo Traveller': 'tempoTraveller',
    }

    const priceKey = priceKeys[category]

    return Number(pack.vehiclePrices[priceKey] ?? 0)
  }

  const totalAmount = selectedVehicle
    ? getVehiclePackagePrice(selectedVehicle.category)
    : 0

  const selectedVehicleAmount = totalAmount

  const handleVehicleSelect = (vehicleId) => {
    setSelectedVehicleId(vehicleId)
    setAvailability(null)
    setMessage('')
  }

  const handleDateChange = (value) => {
    setTravelDate(value)
    setAvailability(null)
    setMessage('')
  }

  const handleBooking = async (e) => {
    e.preventDefault()
    setMessage('')

    if (!token) {
      navigate('/login')
      return
    }

    if (!selectedVehicleId) {
      setMessage('Please select a vehicle')
      return
    }

    if (!travelDate) {
      setMessage('Please select your travel date')
      return
    }

    if (!availability) {
      setMessage('Please wait until vehicle availability is checked')
      return
    }

    if (Number(travelers) > availability.availableSeats) {
      setMessage(`Only ${availability.availableSeats} seats are available`)
      return
    }

    if (selectedVehicleAmount <= 0) {
      setMessage('Price is not configured for this vehicle category')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          packageId: id,
          vehicleId: selectedVehicleId,
          travelDate,
          travelers: Number(travelers),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Booking failed')
      }

      alert('Booking successful! Your booking is Pending.')
      navigate('/my-bookings')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (pageLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-green-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-green-700" />
          <p className="mt-4 font-medium text-green-900">
            Loading your travel details...
          </p>
        </div>
      </div>
    )
  }

  if (!pack) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-5">
        <div className="max-w-md rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
          <AlertCircle className="mx-auto text-red-600" size={42} />
          <h2 className="mt-4 text-xl font-bold text-red-800">
            Unable to Load Package
          </h2>
          <p className="mt-2 text-sm text-red-600">
            {message || 'Package not found'}
          </p>
          <button
            onClick={() => navigate('/packages')}
            className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            Back to Packages
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-hidden bg-white">

      {/* HERO */}
      <section className="relative overflow-hidden bg-green-950 px-5 py-14 sm:py-16">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-green-700/30 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-green-300">
            <ShieldCheck size={17} />
            Secure Travel Booking
          </p>

          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Book Your <span className="text-green-300">Journey</span>
          </h1>

          <p className="mt-4 max-w-xl leading-7 text-white/75">
            Complete your travel details, select your preferred vehicle
            and get ready for an unforgettable experience.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:py-16">

        {/* PACKAGE DETAILS */}
        <div className="mb-9 overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">
          <div className="grid md:grid-cols-[280px_1fr]">
            {pack.image ? (
              <img
                src={pack.image}
                alt={pack.name}
                className="h-52 w-full object-cover md:h-full"
              />
            ) : (
              <div className="flex h-52 items-center justify-center bg-green-50 text-green-700 md:h-full">
                <MapPin size={45} />
              </div>
            )}

            <div className="flex flex-col justify-center p-6 sm:p-8">
              <span className="w-fit rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-800">
                {pack.category || 'Travel Package'}
              </span>

              <h2 className="mt-4 text-2xl font-bold text-green-950 sm:text-3xl">
                {pack.name}
              </h2>

              <div className="mt-4 flex flex-wrap gap-5 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-green-700" />
                  {pack.country}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={17} className="text-green-700" />
                  {pack.duration}
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-gray-500">
                Select a vehicle to see its package price.
              </p>
            </div>
          </div>
        </div>

        {message && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            {message}
          </div>
        )}

        <form onSubmit={handleBooking}>
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_350px]">

            {/* LEFT SIDE */}
            <div className="space-y-8">

              {/* TRAVEL DETAILS */}
              <section className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7">
                  <p className="text-sm font-bold uppercase tracking-wider text-green-700">
                    Step 01
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-green-950">
                    Travel Details
                  </h2>
                  <p className="mt-2 text-sm text-gray-500">
                    Choose your preferred date and number of travelers.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-950">
                      <CalendarDays size={18} className="text-green-700" />
                      Travel Date
                    </label>

                    <input
                      type="date"
                      min={minDate}
                      value={travelDate}
                      onChange={(e) => handleDateChange(e.target.value)}
                      required
                      className="h-13 w-full rounded-xl border border-green-200 bg-green-50/50 px-4 text-sm text-green-950 outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
                    />
                  </div>

                  <div>
                    <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-950">
                      <Users size={18} className="text-green-700" />
                      Number of Travelers
                    </label>

                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      required
                      className="h-13 w-full rounded-xl border border-green-200 bg-green-50/50 px-4 text-sm text-green-950 outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>
              </section>

              {/* VEHICLE SELECTION */}
              <section className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7">
                  <p className="text-sm font-bold uppercase tracking-wider text-green-700">
                    Step 02
                  </p>
                  <h2 className="mt-2 flex items-center gap-3 text-2xl font-bold text-green-950">
                    <Bus size={25} className="text-green-700" />
                    Select Your Vehicle
                  </h2>
                  <p className="mt-2 text-sm text-gray-500">
                    Vehicle prices are calculated per trip, not per person.
                  </p>
                </div>

                {vehicles.length === 0 ? (
                  <div className="rounded-xl bg-yellow-50 p-5 text-sm text-yellow-800">
                    No vehicles are currently available.
                  </div>
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2">
                    {vehicles.map((vehicle, index) => {
                      const packagePrice = getVehiclePackagePrice(
                        vehicle.category
                      )
                      const isSelected =
                        selectedVehicleId === vehicle._id

                      return (
                        <button
                          type="button"
                          key={vehicle._id}
                          onClick={() => handleVehicleSelect(vehicle._id)}
                          className={`group overflow-hidden rounded-2xl border-2 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-up ${
                            isSelected
                              ? 'border-green-700 bg-green-50 shadow-md'
                              : 'border-gray-100 bg-white hover:border-green-300'
                          }`}
                          style={{
                            animationDelay: `${index * 100}ms`,
                          }}
                        >
                          <div className="relative h-44 overflow-hidden bg-green-50">
                            {vehicle.images?.[0]?.url ? (
                              <img
                                src={vehicle.images[0].url}
                                alt={vehicle.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-green-700">
                                <Bus size={45} />
                              </div>
                            )}

                            <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-green-800 shadow">
                              {vehicle.category}
                            </span>

                            {isSelected && (
                              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-green-700 text-white shadow">
                                <CheckCircle size={20} />
                              </span>
                            )}
                          </div>

                          <div className="p-5">
                            <h3 className="text-lg font-bold text-green-950">
                              {vehicle.name}
                            </h3>

                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                              <span>
                                Seats: {vehicle.seatingCapacity}
                              </span>
                              <span>
                                AC: {String(vehicle.airConditioned)}
                              </span>
                            </div>

                            <div className="mt-4 border-t border-green-100 pt-4">
                              <p className="text-xs text-gray-500">
                                Price per trip
                              </p>

                              <p className="mt-1 flex items-center text-xl font-bold text-green-800">
                                <IndianRupee size={18} />
                                {packagePrice.toLocaleString('en-IN')}
                              </p>

                              {packagePrice <= 0 && (
                                <p className="mt-1 text-xs text-red-600">
                                  Price not configured for this category
                                </p>
                              )}
                            </div>

                            <p className={`mt-4 text-sm font-bold ${
                              isSelected ? 'text-green-800' : 'text-gray-400'
                            }`}>
                              {isSelected ? '✓ Selected Vehicle' : 'Select Vehicle'}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </section>

              {/* AVAILABILITY */}
              {selectedVehicleId && travelDate && (
                <section className="rounded-2xl border border-green-100 bg-green-50/60 p-6 sm:p-8">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-green-950">
                    <Users size={21} className="text-green-700" />
                    Vehicle Seat Availability
                  </h3>

                  {!token ? (
                    <p className="mt-3 text-sm text-green-800">
                      Please login to check available seats.
                    </p>
                  ) : vehicleLoading ? (
                    <p className="mt-3 text-sm text-green-800">
                      Checking available seats...
                    </p>
                  ) : availability ? (
                    <>
                      <div className="mt-5 grid grid-cols-3 gap-3">
                        <div className="rounded-xl bg-white p-3 text-center">
                          <p className="text-xs text-gray-500">Total</p>
                          <p className="mt-1 text-2xl font-bold text-green-950">
                            {availability.seatingCapacity}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white p-3 text-center">
                          <p className="text-xs text-gray-500">Booked</p>
                          <p className="mt-1 text-2xl font-bold text-orange-600">
                            {availability.bookedSeats}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white p-3 text-center">
                          <p className="text-xs text-gray-500">Available</p>
                          <p className="mt-1 text-2xl font-bold text-green-700">
                            {availability.availableSeats}
                          </p>
                        </div>
                      </div>

                      {availability.availableSeats === 0 && (
                        <p className="mt-4 font-semibold text-red-600">
                          This vehicle is fully booked on this date.
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="mt-3 text-sm text-blue-700">
                      Availability could not be loaded. Please try again.
                    </p>
                  )}
                </section>
              )}
            </div>

            {/* RIGHT SIDE - SUMMARY */}
            <aside className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-lg">
                <div className="bg-green-950 p-6 text-white">
                  <p className="text-sm font-medium text-green-300">
                    Your Reservation
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    Booking Summary
                  </h2>
                </div>

                <div className="space-y-5 p-6">
                  <div>
                    <p className="text-xs text-gray-500">Destination</p>
                    <p className="mt-1 font-bold text-green-950">
                      {pack.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {pack.country}
                    </p>
                  </div>

                  <div className="border-t border-green-100 pt-4">
                    <div className="mb-3 flex justify-between gap-3 text-sm">
                      <span className="text-gray-500">Travel Date</span>
                      <span className="font-semibold text-green-950">
                        {travelDate || 'Not selected'}
                      </span>
                    </div>

                    <div className="mb-3 flex justify-between gap-3 text-sm">
                      <span className="text-gray-500">Travelers</span>
                      <span className="font-semibold text-green-950">
                        {travelers}
                      </span>
                    </div>

                    <div className="mb-3 flex justify-between gap-3 text-sm">
                      <span className="text-gray-500">Vehicle</span>
                      <span className="text-right font-semibold text-green-950">
                        {selectedVehicle?.name || 'Not selected'}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3 text-sm">
                      <span className="text-gray-500">Vehicle Category</span>
                      <span className="font-semibold text-green-950">
                        {selectedVehicle?.category || '—'}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-green-100 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Package Amount / Trip
                      </span>
                      <span className="font-semibold text-green-950">
                        ₹{selectedVehicleAmount.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between rounded-xl bg-green-50 p-4">
                      <span className="font-bold text-green-950">
                        Total Amount
                      </span>
                      <span className="flex items-center text-xl font-bold text-green-800">
                        <IndianRupee size={18} />
                        {totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-gray-500">
                      Total is charged per trip. It does not change based on
                      the number of travelers.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={
                      loading ||
                      vehicleLoading ||
                      !selectedVehicleId ||
                      !travelDate ||
                      !availability ||
                      availability.availableSeats < Number(travelers) ||
                      Number(travelers) < 1 ||
                      Number(travelers) > 20 ||
                      selectedVehicleAmount <= 0
                    }
                    className="w-full rounded-xl bg-red-600 px-5 py-4 font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                  >
                    {loading ? 'Processing...' : 'Confirm Booking'}
                  </button>

                  {!token && (
                    <p className="text-center text-xs text-gray-500">
                      You will be asked to login before booking.
                    </p>
                  )}

                  <div className="flex items-center justify-center gap-2 text-xs text-green-700">
                    <ShieldCheck size={16} />
                    Secure booking experience
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </form>
      </main>
    </div>
  )
}
