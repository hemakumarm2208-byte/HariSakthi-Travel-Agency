
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Compass, Plane, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-gradient-to-b from-green-50 to-white px-5 py-20">

      {/* Background Decorations */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-100/60 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-green-100/60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-2xl text-center animate-fade-up">

        {/* Icon */}
        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-green-100 text-green-800 shadow-sm animate-float">
          <Compass size={42} />
        </div>

        {/* 404 */}
        <h1 className="text-8xl font-extrabold leading-none tracking-tight text-green-900 sm:text-9xl">
          404
        </h1>

        <div className="mx-auto mt-5 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-red-600">
          <Search size={16} />
          Page Not Found
        </div>

        <h2 className="mt-5 text-2xl font-bold text-green-950 sm:text-3xl">
          Oops! Looks Like You're Lost
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
          The page you're looking for may have been moved or doesn't exist.
          Don't worry, your next adventure is just one click away!
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            to="/"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-7 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl"
          >
            <ArrowLeft size={19} className="transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <Link
            to="/packages"
            className="group inline-flex items-center justify-center gap-2 rounded-lg border border-green-800 bg-white px-7 py-4 font-semibold text-green-900 transition-all duration-300 hover:-translate-y-1 hover:bg-green-900 hover:text-white"
          >
            Explore Packages
            <ArrowRight size={19} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>

        {/* Brand */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm font-semibold text-green-800">
          <Plane size={17} />
          HariShakthi Travels
        </div>

      </div>
    </div>
  )
}
