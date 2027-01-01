
import {
  Globe2,
  Heart,
  ShieldCheck,
  Users,
  Compass,
  Plane,
  ArrowRight,
  Sparkles,
  MapPin,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function About() {
  const features = [
    {
      icon: Heart,
      title: 'Memorable Trips',
      description: 'Travel experiences designed to create lasting memories.',
    },
    {
      icon: ShieldCheck,
      title: 'Trusted Service',
      description: 'We focus on making your travel smooth and comfortable.',
    },
    {
      icon: Users,
      title: 'Customer Care',
      description: 'We value every traveler and their experience.',
    },
    {
      icon: Plane,
      title: 'Amazing Destinations',
      description: 'Discover beautiful places and exciting journeys.',
    },
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-white">

      {/* Hero Section */}
      <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-green-950 px-6 py-24 text-center">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85"
          alt="Beautiful mountain lake destination"
          className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-950/70 to-green-950/40" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium text-green-100 backdrop-blur-md">
            <Sparkles size={16} />
            Welcome to HariShakthi
          </div>

          <h1 className="animate-fade-up text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            Explore The World
            <span className="block text-green-300">With Us</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-8 text-white/85 sm:text-lg [animation-delay:200ms]">
            We make every journey special with memorable destinations,
            comfortable travel and experiences you will cherish forever.
          </p>

          <div className="mt-9 animate-fade-up [animation-delay:400ms]">
            <Link
              to="/packages"
              className="group inline-flex items-center gap-3 rounded-xl bg-red-600 px-7 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-2xl"
            >
              Explore Our Packages
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">

        <div className="group relative animate-fade-up">
          <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-3xl bg-green-100" />

          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful mountain destination"
              className="h-[350px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[450px]"
            />
          </div>

          <div className="absolute -bottom-6 right-5 rounded-2xl border border-green-100 bg-white p-5 shadow-xl sm:right-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
                <Plane size={25} />
              </div>
              <div>
                <p className="font-bold text-green-950">Explore More</p>
                <p className="text-xs text-gray-500">Travel With Happiness</p>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-fade-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
            <MapPin size={16} />
            Who We Are
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-green-950 sm:text-4xl">
            Making Your Travel Dreams
            <span className="text-green-700"> Come True</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600">
            HariShakthi is a travel agency dedicated to making your trips
            simple, comfortable and memorable. We help travelers discover
            beautiful destinations through carefully planned travel packages.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-600">
            Whether you are planning a family vacation, a romantic getaway
            or an adventure trip, we are here to make your journey enjoyable
            from beginning to end.
          </p>

          <div className="mt-8 space-y-4">
            {[
              'Comfortable travel arrangements',
              'Beautiful destinations and experiences',
              'Friendly customer support',
            ].map((text, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <ShieldCheck size={17} />
                </div>
                <p className="font-medium text-gray-700">{text}</p>
              </div>
            ))}
          </div>

          <Link
            to="/contact"
            className="group mt-9 inline-flex items-center gap-2 font-bold text-green-800 transition-colors hover:text-red-600"
          >
            Get in Touch
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-2"
            />
          </Link>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-green-50/70 px-5 py-20 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-green-700">
              Our Purpose
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-green-950 sm:text-4xl">
              What Drives Us
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
              Our goal is to make every travel experience comfortable,
              meaningful and unforgettable.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">

            <div className="group rounded-3xl border border-green-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-green-300 hover:shadow-xl sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Compass size={34} />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-green-950">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                To provide enjoyable, reliable and affordable travel
                experiences while making every customer feel special.
              </p>

              <div className="mt-7 h-1 w-16 rounded-full bg-green-600 transition-all duration-500 group-hover:w-28" />
            </div>

            <div className="group rounded-3xl border border-green-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-green-300 hover:shadow-xl sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Globe2 size={34} />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-green-950">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                To become a trusted travel partner for people who want to
                explore new places and create unforgettable memories.
              </p>

              <div className="mt-7 h-1 w-16 rounded-full bg-green-600 transition-all duration-500 group-hover:w-28" />
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-24">

        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
            <Star size={16} />
            Why Choose Us
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-green-950 sm:text-4xl">
            Travel With Confidence
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
            We focus on the little details that make your journey special.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={index}
                style={{ animationDelay: `${index * 120}ms` }}
                className="animate-fade-up group rounded-3xl border border-green-100 bg-white p-7 text-center shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-green-300 hover:shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-green-800 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-green-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>

                <div className="mx-auto mt-6 h-1 w-10 rounded-full bg-green-300 transition-all duration-500 group-hover:w-20 group-hover:bg-green-700" />
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA - Different from Footer */}
      <section className="bg-green-50 px-5 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl border border-green-100 bg-white p-7 shadow-xl sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">

          {/* CTA Content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
              <Sparkles size={16} />
              Your Journey Begins
            </div>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-green-950 sm:text-4xl">
              Ready to Explore
              <span className="block text-green-700">
                Somewhere New?
              </span>
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-gray-600">
              Discover amazing destinations, choose your favourite
              package and let us make your next trip unforgettable.
            </p>

            <Link
              to="/packages"
              className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-red-600 px-7 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl"
            >
              Explore Packages
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>
          </div>

          {/* CTA Image */}
          <div className="group relative animate-fade-up">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"
                alt="Beautiful travel landscape"
                className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-80"
              />
            </div>

            <div className="absolute -bottom-4 left-4 rounded-xl border border-green-100 bg-white px-5 py-4 shadow-xl sm:left-6">
              <p className="font-bold text-green-950">
                Explore More. Travel More.
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Create beautiful memories.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}
