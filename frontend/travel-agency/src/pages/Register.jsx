
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Plane,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle,
} from 'lucide-react'
import API_URL from '../services/api'

export default function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    if (form.password.length < 8) {
      setMessage('Password must contain at least 8 characters.')
      return
    }

    if (form.password !== confirmPassword) {
      setMessage('Passwords do not match. Please try again.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      navigate('/login', {
        state: { message: 'Account created successfully! Please login.' },
      })
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100'

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-green-50 px-4 py-12">

      {/* Background Decoration */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-green-200/40 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-green-300/30 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

        {/* Left Image Section */}
        <div className="relative hidden min-h-[720px] overflow-hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
            alt="Beautiful travel destination"
            className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-green-950/95 via-green-950/40 to-green-950/10" />

          <div className="absolute left-10 top-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-800 shadow-lg">
              <Plane size={27} />
            </div>

            <span className="text-2xl font-extrabold text-white">
              HariShakthi
            </span>
          </div>

          <div className="absolute bottom-12 left-10 right-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md">
              <Sparkles size={16} className="text-green-300" />
              Start Your Adventure
            </div>

            <h2 className="text-4xl font-extrabold leading-tight text-white xl:text-5xl">
              Explore More.
              <span className="block text-green-300">
                Experience More.
              </span>
            </h2>

            <p className="mt-5 max-w-md leading-8 text-white/80">
              Create your account and discover exciting destinations,
              comfortable journeys and unforgettable travel experiences.
            </p>

            <div className="mt-8 space-y-4 text-sm font-medium text-white/90">
              <div className="flex items-center gap-3">
                <CheckCircle size={19} className="text-green-300" />
                Explore exciting travel packages
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle size={19} className="text-green-300" />
                Manage your bookings easily
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle size={19} className="text-green-300" />
                Plan your next adventure
              </div>
            </div>
          </div>
        </div>

        {/* Right Register Section */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-12">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <Link
              to="/"
              className="mb-9 flex items-center justify-center gap-2 lg:hidden"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-800 text-white">
                <Plane size={24} />
              </div>

              <span className="text-2xl font-extrabold text-green-950">
                HariShakthi
              </span>
            </Link>

            <div className="mb-8">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
                <Sparkles size={16} />
                Customer Registration
              </div>

              <h1 className="text-3xl font-extrabold text-green-950 sm:text-4xl">
                Create Account
              </h1>

              <p className="mt-3 leading-7 text-gray-500">
                Join HariShakthi and begin your next travel adventure.
              </p>
            </div>

            {/* Error Message */}
            {message && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
                  />

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
                  />

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-green-800"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Password must contain at least 8 characters.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
                  />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-green-800"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-6 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating Account...' : 'Create My Account'}

                {!loading && (
                  <ArrowRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-8 border-t border-gray-100 pt-7 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-bold text-green-700 transition-colors hover:text-red-600"
                >
                  Login
                </Link>
              </p>
            </div>

            {/* Back Home */}
            <Link
              to="/"
              className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-green-800"
            >
              <ArrowRight size={15} className="rotate-180" />
              Back to Home
            </Link>

          </div>
        </div>
      </div>
    </div>
  )
}
