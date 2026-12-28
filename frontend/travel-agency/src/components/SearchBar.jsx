
import { useState } from 'react'
import { MapPin, CalendarDays, Users, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar() {
  const navigate = useNavigate()

  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [travelers, setTravelers] = useState('2')

  function handleSearch(e) {
    e.preventDefault()

    const params = new URLSearchParams({
      destination,
      date,
      travelers,
    })

    navigate(`/packages?${params.toString()}`)
  }

  return (
    <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-5">
      <form
        onSubmit={handleSearch}
        className="grid gap-5 rounded-2xl bg-white p-6 shadow-xl md:grid-cols-4 md:items-end"
      >
        <div>
          <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-950">
            <MapPin size={18} className="text-orange-500" />
            Destination
          </label>
          <input
            type="text"
            placeholder="Where to go?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-950">
            <CalendarDays size={18} className="text-orange-500" />
            Travel Date
          </label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-950">
            <Users size={18} className="text-orange-500" />
            Travelers
          </label>
          <select
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-orange-500"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
              <option key={number} value={number}>
                {number} {number === 1 ? 'Person' : 'People'}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-lg bg-green-900 px-5 py-3.5 font-semibold text-white transition hover:bg-orange-500"
        >
          <Search size={18} /> Search Trips
        </button>
      </form>
    </section>
  )
}
