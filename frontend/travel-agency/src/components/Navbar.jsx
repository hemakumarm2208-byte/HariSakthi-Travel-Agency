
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
  Menu,
  X,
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
  const [mobileMenu, setMobileMenu] = useState(false)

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

    setMobileMenu(false)
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('customerToken')
    localStorage.removeItem('customerUser')
    setCustomer(null)
    setMobileMenu(false)
    navigate('/')
  }

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? 'text-green-800 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-red-600'
        : 'text-gray-600 hover:text-green-800'
    }`

  return (
    <nav className="sticky top-0 z-50 border-b border-green-100/70 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:py-4">

        {/* Logo */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-900 text-white shadow-md transition-all duration-300 group-hover:-rotate-6 group-hover:bg-green-800 group-hover:shadow-lg">
            <Plane size={23} className="transition-transform duration-500 group-hover:translate-x-1" />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-green-950 sm:text-2xl">
              Hari<span className="text-green-600">Sakthi</span>
            </h1>
            <p className="text-[9px] font-semibold tracking-[2.5px] text-gray-400 sm:text-[10px]">
              TRAVEL & TOURS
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
            <NavLink
              to="/my-bookings"
              className={navLinkClass}
            >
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
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-green-950 transition-all duration-300 hover:bg-green-50"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-800">
                  <User size={18} />
                </div>
                <span className="max-w-[110px] truncate">
                  {customer.name}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-3 text-sm font-semibold text-green-900 transition-all duration-300 hover:bg-green-50"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="group flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
              >
                Get Started
                <ChevronRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-100 text-green-900 transition-all duration-300 hover:bg-green-50 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          mobileMenu
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-green-100 bg-white px-5 py-5 sm:px-6">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-green-50 text-green-900'
                        : 'text-gray-600 hover:bg-green-50 hover:text-green-900'
                    }`
                  }
                >
                  {link.name}
                  <ChevronRight size={16} />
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

            <div className="mt-5 border-t border-gray-100 pt-5">
              {customer ? (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 rounded-lg bg-green-50 p-3 font-semibold text-green-950"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                      <User size={19} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">Welcome back</p>
                      <p className="truncate text-sm">{customer.name}</p>
                    </div>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-red-700"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    className="rounded-lg border border-green-800 px-4 py-3 text-center text-sm font-semibold text-green-900 transition-all duration-300 hover:bg-green-50"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="rounded-lg bg-red-600 px-4 py-3 text-center text-sm font-semibold text-white transition-all duration-300 hover:bg-red-700"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
