
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PackageCard({ pack }) {
  const vehiclePrices = pack.vehiclePrices || {}

  const validPrices = Object.values(vehiclePrices)
    .map((price) => Number(price))
    .filter((price) => Number.isFinite(price) && price > 0)

  const startingPrice =
    validPrices.length > 0 ? Math.min(...validPrices) : null

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

      {/* Package Image */}
      <div className="relative h-60 overflow-hidden bg-green-50">
        {pack.image ? (
          <img
            src={pack.image}
            alt={pack.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-green-600 transition-transform duration-500 group-hover:scale-110">
            <MapPin size={45} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-green-950/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="absolute left-4 top-4 rounded-full bg-green-800 px-4 py-2 text-xs font-semibold text-white shadow-md transition-all duration-300 group-hover:scale-105">
          {pack.tag || pack.category || 'Travel Package'}
        </span>
      </div>

      {/* Package Details */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={16} className="text-green-700" />
          {pack.country}
        </div>

        <h3 className="mt-3 text-2xl font-bold text-green-950 transition-colors duration-300 group-hover:text-green-700">
          {pack.name}
        </h3>

        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <Clock size={16} className="text-green-700" />
          {pack.duration}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
          <div>
            <p className="text-xs text-gray-500">
              {startingPrice !== null ? 'Starting from' : 'Pricing'}
            </p>

            <p className="mt-1 text-xl font-bold text-green-900">
              {startingPrice !== null
                ? `₹${startingPrice.toLocaleString('en-IN')}`
                : 'Price on request'}
            </p>
          </div>

          <Link
            to={`/booking/${pack._id || pack.id}`}
            className="group/btn flex items-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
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
}
