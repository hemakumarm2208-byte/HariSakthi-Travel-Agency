
import { ArrowRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-green-950 sm:min-h-[650px]">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=85"
        alt="Beautiful mountain lake travel destination"
        className="absolute inset-0 h-full w-full object-cover object-[60%_center] animate-slow-zoom"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-950/65 to-green-950/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-6">
        <div className="max-w-2xl">

          <div className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
            <Compass size={17} className="animate-gentle-pulse" />
            Discover Your Next Adventure
          </div>

          <h1 className="animate-fade-up text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Your Journey,
            <span className="block text-green-300">
              Our Passion.
            </span>
          </h1>

          <p className="mt-6 max-w-xl animate-fade-up text-base leading-8 text-white/85 sm:text-lg [animation-delay:200ms]">
            Explore beautiful destinations, enjoy comfortable journeys
            and create unforgettable memories with us.
          </p>

          <div className="mt-9 flex animate-fade-up flex-wrap gap-4 [animation-delay:400ms]">

            <Link
              to="/packages"
              className="group inline-flex items-center gap-3 rounded-lg bg-red-600 px-7 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-2xl"
            >
              Explore Packages
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>

            <Link
              to="/about"
              className="rounded-lg border border-white/70 px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-green-950"
            >
              Discover More
            </Link>

          </div>

          <div className="mt-12 flex animate-fade-up flex-wrap gap-8 text-sm text-white/90 [animation-delay:600ms]">

            <div className="transition-transform duration-300 hover:-translate-y-2">
              <p className="text-xl font-bold text-white">Amazing</p>
              <p>Destinations</p>
            </div>

            <div className="transition-transform duration-300 hover:-translate-y-2">
              <p className="text-xl font-bold text-white">Comfortable</p>
              <p>Travel</p>
            </div>

            <div className="transition-transform duration-300 hover:-translate-y-2">
              <p className="text-xl font-bold text-white">Friendly</p>
              <p>Support</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
