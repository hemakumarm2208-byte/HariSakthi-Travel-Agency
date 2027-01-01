
import { useEffect, useState } from 'react'
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import {
  Plane,
  LogOut,
  User,
  ChevronRight,
} from 'lucide-react'

const links = [
  { name: 'Home', path: '/' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'Packages', path: '/packages' },
  { name: 'Vehicles', path: '/vehicles' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const [customer, setCustomer] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('customerToken')
    const user = localStorage.getItem('customerUser')

    if (token && user) {
      try {
        setCustomer(JSON.parse(user))
      } catch {
        setCustomer(null)
      }
    } else {
      setCustomer(null)
    }
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('customerToken')
    localStorage.removeItem('customerUser')
    setCustomer(null)
    navigate('/')
  }

  const navLinkClass = ({ isActive }) =>
    `relative shrink-0 whitespace-nowrap py-2 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? 'text-green-800 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-red-600'
        : 'text-gray-600 hover:text-green-800'
    }`

  return (
    <nav className="sticky top-0 z-50 border-b border-green-100/70 bg-white/95 shadow-sm backdrop-blur-xl">

      {/* Logo and Desktop Authentication */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-4">

        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-900 text-white shadow-md transition-all duration-300 group-hover:-rotate-6">
            <Plane size={22} />
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-green-950 sm:text-2xl">
              Hari<span className="text-green-600">Shakthi</span>
            </h1>
           <p className="mt-1 text-[10px] font-bold leading-tight tracking-wide text-green-700 sm:text-[11px]">
  Tours and Travels and Car Rental Services
</p>
           
           
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}

          {customer && (
            <NavLink to="/my-bookings" className={navLinkClass}>
              My Bookings
            </NavLink>
          )}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 md:flex">
          {customer ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-green-950 hover:bg-green-50"
              >
                <User size={18} />
                <span className="max-w-[110px] truncate">
                  {customer.name}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-3 text-sm font-semibold text-green-900 hover:bg-green-50"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Get Started
                <ChevronRight size={17} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Login / Profile */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          {customer ? (
            <Link
              to="/profile"
              aria-label="My Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-800"
            >
              <User size={19} />
            </Link>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Horizontal Navigation */}
      <div className="border-t border-green-100 bg-white md:hidden">
        <div className="scrollbar-hide flex items-center gap-6 overflow-x-auto px-4 py-2.5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}

          {customer && (
            <NavLink
              to="/my-bookings"
              className={navLinkClass}
            >
              My Bookings
            </NavLink>
          )}
        </div>
      </div>

    </nav>
  )
}
