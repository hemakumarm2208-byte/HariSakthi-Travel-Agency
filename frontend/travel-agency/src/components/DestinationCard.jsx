
import { MapPin, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DestinationCard({ destination }) {
  return (
    <Link
      to="/destinations"
      className="group relative block h-[350px] overflow-hidden rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
    >
      <img
        src={destination.image}
        alt={destination.country}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/20 to-transparent transition-all duration-500 group-hover:from-green-950/95" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
        <div className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
          <div className="mb-2 flex items-center gap-2 text-sm text-green-200">
            <MapPin size={16} />
            Explore Destination
          </div>

          <h3 className="text-2xl font-bold text-white">
            {destination.country}
          </h3>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-green-900 transition-all duration-500 group-hover:rotate-45 group-hover:bg-red-600 group-hover:text-white">
          <ArrowUpRight size={22} />
        </div>
      </div>
    </Link>
  )
}
