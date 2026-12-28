
import { Star } from 'lucide-react'

export default function TestimonialCard({ review }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
      <div className="flex gap-1 text-orange-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={17} fill="currentColor" />
        ))}
      </div>

      <p className="mt-5 leading-7 text-gray-600">
        "{review.message}"
      </p>

      <div className="mt-7 flex items-center gap-4">
        <img
          src={review.image}
          alt={review.name}
          className="h-12 w-12 rounded-full object-cover"
        />

        <div>
          <h4 className="font-bold text-green-950">{review.name}</h4>
          <p className="mt-1 text-xs text-gray-500">{review.location}</p>
        </div>
      </div>
    </div>
  )
}
