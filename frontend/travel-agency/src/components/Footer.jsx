
import { Link } from 'react-router-dom'
import {
  Plane,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
  Globe,
} from 'lucide-react'

export default function Footer() {
  const whatsappNumber = '918072060178'
  const callNumber = '+919566686667'

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Packages', path: '/packages' },
    { name: 'Vehicles', path: '/vehicles' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <footer className="relative overflow-hidden bg-green-950 text-white">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-green-700/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-green-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-6 pt-14 sm:px-6 sm:pt-16">

        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-900 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Plane size={25} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Hari<span className="text-green-400">Sakthi</span>
                </h2>
                <p className="text-[10px] font-semibold tracking-[3px] text-green-200">
                  TRAVEL & TOURS
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-green-100/70">
              Discover the world, your way. Explore beautiful destinations,
              enjoy comfortable journeys and create unforgettable memories
              with HariShakthi.
            </p>

            {/* WhatsApp */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#25D366]"
              >
                <MessageCircle size={19} />
              </a>

              <a
                href={`tel:${callNumber}`}
                aria-label="Call us"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                <Phone size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex w-fit items-center gap-2 text-sm text-green-100/70 transition-all duration-300 hover:translate-x-1 hover:text-green-300"
                >
                  <ArrowUpRight
                    size={14}
                    className="text-green-400 opacity-0 transition-all duration-300 group-hover:opacity-100"
                  />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Contact Us
            </h3>

            <div className="mt-5 flex flex-col gap-5">
              <a
                href="mailto:harishakthitra@gmail.com"
                className="group flex items-start gap-3 text-sm text-green-100/70 transition-colors hover:text-green-300"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-green-300 transition-colors group-hover:bg-green-700">
                  <Mail size={17} />
                </div>
                <span className="break-all pt-2">
                  harishakthitra@gmail.com
                </span>
              </a>

              <a
                href={`tel:${callNumber}`}
                className="group flex items-start gap-3 text-sm text-green-100/70 transition-colors hover:text-green-300"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-green-300 transition-colors group-hover:bg-green-700">
                  <Phone size={17} />
                </div>
                <span className="pt-2">
                  +91 95666 86667
                </span>
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-sm text-green-100/70 transition-colors hover:text-green-300"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-green-300 transition-colors group-hover:bg-green-700">
                  <MessageCircle size={17} />
                </div>
                <span className="pt-2">
                  +91 80720 60178
                </span>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Explore With Us
            </h3>

            <p className="mt-5 text-sm leading-7 text-green-100/70">
              Your next adventure is just one step away. Find your favourite
              destination and start planning your journey today.
            </p>

            <Link
              to="/packages"
              className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl"
            >
              Explore Packages
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-green-100/60">
            © 2026 HariShakthi. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-green-100/60">
            <Globe size={14} className="text-green-400" />
            Discover the World, Your Way.
          </p>

          <Link
            to="/"
            className="text-xs font-semibold text-green-300 transition-colors hover:text-white"
          >
            Back to Top ↑
          </Link>
        </div>
      </div>
    </footer>
  )
}
