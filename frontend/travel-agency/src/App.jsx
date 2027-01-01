
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import CustomerLayout from './layouts/CustomerLayout'
import AdminLayout from './layouts/AdminLayout'

import Home from './pages/Home'
import Destinations from './pages/Destinations'
import Packages from './pages/Packages'
import Booking from './pages/Booking'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import MyBookings from './pages/MyBookings'
import NotFound from './pages/NotFound'
import Profile from './pages/Profile'
import Vehicles from './pages/Vehicles'

import AdminLogin from './admin/AdminLogin'
import Dashboard from './admin/Dashboard'
import AdminPackages from './admin/AdminPackages'
import AdminBookings from './admin/AdminBookings'
import AdminCustomers from './admin/AdminCustomers'
import AdminMessages from './admin/AdminMessages'
import AdminVehicles from './admin/AdminVehicles'
import AdminReviews from './admin/AdminReviews'

import ProtectedRoute from './components/ProtectedRoute'

// Scroll to top whenever the page changes
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Customer Pages */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/vehicles" element={<Vehicles />} />

          <Route element={<ProtectedRoute role="customer" />}>
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Admin Login - Without Sidebar */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Pages with Admin Layout */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/packages" element={<AdminPackages />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/customers" element={<AdminCustomers />} />
            <Route path="/admin/messages" element={<AdminMessages />} />
            <Route path="/admin/vehicles" element={<AdminVehicles />} />
            <Route path="/admin/reviews" element={<AdminReviews />} />
          </Route>
        </Route>

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
