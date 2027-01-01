
import { useNavigate } from 'react-router-dom'
import {
  Package,
  CalendarCheck,
  Users,
  Mail,
  Star,
  CarFront,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  LayoutDashboard,
} from 'lucide-react'

function Dashboard() {
  const navigate = useNavigate()

  const cards = [
    {
      title: 'Packages',
      description: 'Add, edit and manage your travel packages.',
      button: 'Manage Packages',
      path: '/admin/packages',
      icon: Package,
      countLabel: 'Travel Package Management',
    },
    {
      title: 'Bookings',
      description: 'View and manage customer travel bookings.',
      button: 'Manage Bookings',
      path: '/admin/bookings',
      icon: CalendarCheck,
      countLabel: 'Booking Management',
    },
    {
      title: 'Customers',
      description: 'View and manage registered customers.',
      button: 'Manage Customers',
      path: '/admin/customers',
      icon: Users,
      countLabel: 'Customer Management',
    },
    {
      title: 'Messages',
      description: 'View and respond to customer enquiries.',
      button: 'View Messages',
      path: '/admin/messages',
      icon: Mail,
      countLabel: 'Enquiry Management',
    },
    {
      title: 'Reviews',
      description: 'Publish, hide and manage customer reviews.',
      button: 'Manage Reviews',
      path: '/admin/reviews',
      icon: Star,
      countLabel: 'Customer Feedback',
    },
    {
      title: 'Vehicles',
      description: 'Add, edit and manage travel vehicles.',
      button: 'Manage Vehicles',
      path: '/admin/vehicles',
      icon: CarFront,
      countLabel: 'Fleet Management',
    },
  ]

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-950 via-green-900 to-green-700 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-12">

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
        <div className="absolute -bottom-32 right-40 h-64 w-64 rounded-full border-[30px] border-white/10" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-green-100 backdrop-blur-sm">
            <Sparkles size={16} />
            Admin Control Center
          </div>

          <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Welcome to
            <span className="block text-green-300">
              HariShakthi Admin!
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-green-100 sm:text-base">
            Manage your travel packages, bookings, customers and
            everything your travel business needs from one place.
          </p>

          <div className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-green-200">
            <ShieldCheck size={18} />
            Secure Administration Panel
          </div>
        </div>
      </section>

      {/* Section Heading */}
      <section>
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
              <LayoutDashboard size={17} />
              MANAGEMENT
            </div>

            <h2 className="mt-2 text-2xl font-bold text-green-950 sm:text-3xl">
              Manage Your Website
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Choose a section below to manage your travel agency.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-800">
            <ShieldCheck size={17} />
            Admin Access
          </div>
        </div>

        {/* Management Cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                style={{ animationDelay: `${index * 100}ms` }}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl animate-fade-up"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-800 transition-all duration-300 group-hover:scale-110 group-hover:bg-green-800 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    Manage
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-green-950 transition-colors duration-300 group-hover:text-green-700">
                  {card.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                  {card.description}
                </p>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-xs font-medium text-gray-400">
                    {card.countLabel}
                  </p>

                  <button
                    onClick={() => navigate(card.path)}
                    className="group/btn mt-4 flex w-full items-center justify-between rounded-xl bg-red-600 px-4 py-3 font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
                  >
                    <span className="text-sm">
                      {card.button}
                    </span>

                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Bottom Information */}
      <section className="flex flex-col gap-3 rounded-2xl border border-green-100 bg-green-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-green-800 shadow-sm">
            <ShieldCheck size={23} />
          </div>

          <div>
            <h3 className="font-bold text-green-950">
              Manage with Confidence
            </h3>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Keep your travel agency information updated.
            </p>
          </div>
        </div>

        <span className="text-sm font-semibold text-green-800">
          HariShakthi Admin Panel
        </span>
      </section>

    </div>
  )
}

export default Dashboard
