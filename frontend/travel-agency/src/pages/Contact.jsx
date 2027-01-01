
import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import API_URL from '../services/api'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setSuccess('')
    setError('')

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Message sending failed')
      }

      setSuccess(data.message || 'Your message has been sent successfully!')

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100'

  return (
    <div className="min-h-screen overflow-hidden bg-white">

      {/* Hero Section */}
      <section className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-green-950 px-5 py-20 text-center sm:px-6">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85"
          alt="Contact our travel team"
          className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
        />

        <div className="absolute inset-0 bg-green-950/80" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="mb-5 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-green-100 backdrop-blur-md">
            <MessageCircle size={16} />
            We'd Love to Hear From You
          </div>

          <h1 className="animate-fade-up text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
            Let's Talk About
            <span className="block text-green-300">Your Next Journey</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl animate-fade-up leading-8 text-white/80 [animation-delay:200ms]">
            Have questions about our travel packages? Our team is ready
            to help you plan a comfortable and memorable trip.
          </p>
        </div>
      </section>

      {/* Contact Main Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-12">

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <div className="mb-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
                <Sparkles size={16} />
                Contact Information
              </div>

              <h2 className="mt-5 text-3xl font-extrabold text-green-950 sm:text-4xl">
                Get In Touch
                <span className="block text-green-700">With Us</span>
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                We are here to answer your questions and help you
                find the perfect travel experience.
              </p>
            </div>

            <div className="space-y-4">

              {/* Email */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=harishakthitra@gmail.com&su=Travel%20Enquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800 transition-all duration-300 group-hover:bg-green-800 group-hover:text-white">
                  <Mail size={25} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="break-all font-bold text-green-950">
                    harishakthitra@gmail.com
                  </p>
                  <p className="mt-1 text-xs text-green-700">
                    Click to send an email
                  </p>
                </div>

                <ArrowRight size={19} className="text-green-700 transition-transform group-hover:translate-x-1" />
              </a>

              {/* Phone */}
              <a
                href="tel:+919566686667"
                className="group flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800 transition-all duration-300 group-hover:bg-green-800 group-hover:text-white">
                  <Phone size={25} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-500">Call Us</p>
                  <p className="font-bold text-green-950">
                    +91 95666 86667
                  </p>
                </div>

                <ArrowRight size={19} className="text-green-700 transition-transform group-hover:translate-x-1" />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918072060178"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800 transition-all duration-300 group-hover:bg-green-800 group-hover:text-white">
                  <MessageCircle size={25} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-500">WhatsApp</p>
                  <p className="font-bold text-green-950">
                    +91 80720 60178
                  </p>
                </div>

                <ArrowRight size={19} className="text-green-700 transition-transform group-hover:translate-x-1" />
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800">
                  <MapPin size={25} />
                </div>

                <div>
                  <p className="text-sm text-gray-500">Our Location</p>
                  <p className="font-bold text-green-950">
                    Coimbatore, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            {/* Support Note */}
            <div className="mt-7 flex items-start gap-3 rounded-2xl bg-green-50 p-5">
              <ShieldCheck size={23} className="mt-1 shrink-0 text-green-700" />

              <div>
                <p className="font-bold text-green-950">
                  We're Here to Help!
                </p>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Contact us for package details, bookings and travel
                  information.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xl sm:p-9 lg:col-span-3 lg:p-10">
            <div>
              <p className="font-bold uppercase tracking-[0.2em] text-green-700">
                Send a Message
              </p>

              <h2 className="mt-3 text-2xl font-extrabold text-green-950 sm:text-3xl">
                How Can We Help You?
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Fill out the form below. Our team will receive your message.
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800"
              >
                <ShieldCheck size={22} className="mt-0.5 shrink-0" />
                <p className="text-sm font-medium">{success}</p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="What is your enquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Your Message
                </label>

                <textarea
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={3000}
                  rows={6}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-6 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
                {loading ? 'Sending Message...' : 'Send Message'}
              </button>

              <p className="text-center text-xs text-gray-400">
                Thank you for choosing HariShakthi!
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-green-50 px-5 py-12 text-center sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-extrabold text-green-950 sm:text-3xl">
            Ready for Your Next Adventure?
          </h2>

          <p className="mt-3 leading-7 text-gray-600">
            Explore our travel packages and discover your next destination.
          </p>

          <Link
            to="/packages"
            className="group mt-6 inline-flex items-center gap-2 font-bold text-green-800 transition-colors hover:text-red-600"
          >
            View Travel Packages
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-2"
            />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Contact
