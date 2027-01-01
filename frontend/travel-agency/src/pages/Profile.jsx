
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User,
  Mail,
  CalendarCheck,
  LogOut,
  ShieldCheck,
  Plane,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

function Profile() {
  const navigate = useNavigate()

  const user = JSON.parse(
    localStorage.getItem('customerUser') || 'null'
  )

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  const handleLogout = () => {
    localStorage.removeItem('customerToken')
    localStorage.removeItem('customerUser')
    navigate('/login', { replace: true })
  }

  if (!user) return null

  const initial = user.name
    ? user.name.charAt(0).toUpperCase()
    : 'U'

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/70 via-white to-white px-5 py-12 sm:px-6 lg:py-16">

      <div className="mx-auto max-w-3xl">

        {/* Heading */}
        <div className="mb-8 text-center animate-fade-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <Sparkles size={16} />
            Your Travel Account
          </div>

          <h1 className="text-3xl font-bold text-green-950 sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
            Manage your account and explore your travel bookings.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-xl shadow-green-900/5 animate-fade-up">

          {/* Green Banner */}
          <div className="relative h-36 overflow-hidden bg-gradient-to-r from-green-950 via-green-800 to-green-700">
            <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-20 left-20 h-48 w-48 rounded-full border-[30px] border-white/10" />

            <div className="relative flex h-full items-center justify-center gap-2 text-white/90">
              <Plane size={22} />
              <span className="text-sm font-semibold tracking-widest">
                HariShakthi TRAVELS
              </span>
            </div>
          </div>

          {/* Avatar */}
          <div className="relative -mt-14 flex justify-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-green-100 text-4xl font-bold text-green-900 shadow-lg transition-transform duration-300 hover:scale-110">
              {initial}
            </div>
          </div>

          {/* Welcome */}
          <div className="px-6 pb-8 pt-4 text-center sm:px-10">
            <h2 className="text-2xl font-bold text-green-950">
              {user.name}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Welcome to HariShakthi!
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-800">
              <ShieldCheck size={15} />
              Registered Customer
            </div>
          </div>

          {/* Account Details */}
          <div className="border-t border-gray-100 px-6 py-8 sm:px-10">

            <h3 className="mb-5 text-lg font-bold text-green-950">
              Account Information
            </h3>

            <div className="space-y-4">

              {/* Name */}
              <div className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4 transition-all duration-300 hover:border-green-200 hover:bg-green-50">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800 transition-transform duration-300 group-hover:scale-110">
                  <User size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-500">
                    Full Name
                  </p>
                  <p className="mt-1 break-words font-semibold text-gray-900">
                    {user.name}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4 transition-all duration-300 hover:border-green-200 hover:bg-green-50">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800 transition-transform duration-300 group-hover:scale-110">
                  <Mail size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-500">
                    Email Address
                  </p>
                  <p className="mt-1 break-all font-semibold text-gray-900">
                    {user.email}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Actions */}
          <div className="border-t border-gray-100 bg-green-50/50 px-6 py-8 sm:px-10">

            <h3 className="mb-5 text-lg font-bold text-green-950">
              Quick Actions
            </h3>

            <button
              onClick={() => navigate('/my-bookings')}
              className="group flex w-full items-center justify-between rounded-xl bg-red-600 px-5 py-4 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
            >
              <span className="flex items-center gap-3">
                <CalendarCheck size={21} />
                My Bookings
              </span>

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              onClick={handleLogout}
              className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-red-200 bg-white px-5 py-4 font-semibold text-red-600 transition-all duration-300 hover:-translate-y-1 hover:border-red-600 hover:bg-red-50"
            >
              <LogOut size={20} />
              Logout
            </button>

          </div>
        </div>

        {/* Bottom Text */}
        <p className="mt-7 text-center text-sm text-gray-500">
          Thank you for choosing{' '}
          <span className="font-semibold text-green-800">
            HariShakthi
          </span>
          . Happy Travels!
        </p>

      </div>
    </div>
  )
}

export default Profile
