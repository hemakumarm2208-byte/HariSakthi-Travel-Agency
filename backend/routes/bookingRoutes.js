
const express = require('express')
const mongoose = require('mongoose')

const Booking = require('../models/Booking')
const Package = require('../models/Package')
const Vehicle = require('../models/Vehicle')

const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

// Get UTC date range for a selected travel date
const getDateRange = (travelDate) => {
  const dateString = String(travelDate)

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return null
  }

  const startDate = new Date(`${dateString}T00:00:00.000Z`)

  if (
    Number.isNaN(startDate.getTime()) ||
    startDate.toISOString().slice(0, 10) !== dateString
  ) {
    return null
  }

  const endDate = new Date(startDate)
  endDate.setUTCDate(endDate.getUTCDate() + 1)

  return { startDate, endDate }
}

// Calculate seats already booked
const getBookedSeats = async (
  vehicleId,
  startDate,
  endDate,
  excludeBookingId = null
) => {
  const query = {
    vehicle: vehicleId,
    travelDate: {
      $gte: startDate,
      $lt: endDate,
    },
    status: { $in: ['Pending', 'Confirmed'] },
  }

  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId }
  }

  const bookings = await Booking.find(query).select('travelers')

  return bookings.reduce((total, booking) => {
    return total + booking.travelers
  }, 0)
}

// Get package price based on selected vehicle category
const getPackagePriceByCategory = (pack, category) => {
  const priceKeys = {
    Car: 'car',
    Van: 'van',
    Bus: 'bus',
    'Tempo Traveller': 'tempoTraveller',
  }

  const priceKey = priceKeys[category]

  if (!priceKey) {
    return null
  }

  const amount = Number(pack.vehiclePrices?.[priceKey])

  if (!Number.isFinite(amount) || amount <= 0) {
    return null
  }

  return amount
}

// Customer checks vehicle availability
router.get('/availability', protect, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({
        message: 'Customer access only',
      })
    }

    const { vehicleId, travelDate } = req.query

    if (!vehicleId || !travelDate) {
      return res.status(400).json({
        message: 'Vehicle and travel date are required',
      })
    }

    if (!mongoose.isValidObjectId(vehicleId)) {
      return res.status(400).json({
        message: 'Invalid vehicle ID',
      })
    }

    const dateRange = getDateRange(travelDate)

    if (!dateRange || dateRange.startDate <= new Date()) {
      return res.status(400).json({
        message: 'Please select a valid future travel date',
      })
    }

    const vehicle = await Vehicle.findOne({
      _id: vehicleId,
      available: true,
    })

    if (!vehicle) {
      return res.status(404).json({
        message: 'Vehicle not found or unavailable',
      })
    }

    const bookedSeats = await getBookedSeats(
      vehicle._id,
      dateRange.startDate,
      dateRange.endDate
    )

    const availableSeats = Math.max(
      0,
      vehicle.seatingCapacity - bookedSeats
    )

    res.json({
      vehicleId: vehicle._id,
      vehicleName: vehicle.name,
      category: vehicle.category,
      seatingCapacity: vehicle.seatingCapacity,
      bookedSeats,
      availableSeats,
      available: availableSeats > 0,
    })
  } catch (error) {
    console.error('Vehicle Availability Error:', error.message)

    res.status(500).json({
      message: error.message,
    })
  }
})

// Customer creates a booking
router.post('/', protect, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({
        message: 'Customer access only',
      })
    }

    const {
      packageId,
      vehicleId,
      travelDate,
      travelers,
    } = req.body

    if (!packageId || !vehicleId || !travelDate || travelers === undefined) {
      return res.status(400).json({
        message: 'Please fill all booking details',
      })
    }

    if (
      !mongoose.isValidObjectId(packageId) ||
      !mongoose.isValidObjectId(vehicleId)
    ) {
      return res.status(400).json({
        message: 'Invalid package or vehicle ID',
      })
    }

    const numberOfTravelers = Number(travelers)

    if (
      !Number.isInteger(numberOfTravelers) ||
      numberOfTravelers < 1
    ) {
      return res.status(400).json({
        message: 'Invalid number of travelers',
      })
    }

    const dateRange = getDateRange(travelDate)

    if (!dateRange || dateRange.startDate <= new Date()) {
      return res.status(400).json({
        message: 'Please select a valid future travel date',
      })
    }

    // Find package
    const pack = await Package.findOne({
      _id: packageId,
      available: true,
    })

    if (!pack) {
      return res.status(404).json({
        message: 'Package not found',
      })
    }

    // Find selected vehicle
    const vehicle = await Vehicle.findOne({
      _id: vehicleId,
      available: true,
    })

    if (!vehicle) {
      return res.status(404).json({
        message: 'Vehicle not found or unavailable',
      })
    }

    // Get package price based on vehicle category
    const selectedPackagePrice = getPackagePriceByCategory(
      pack,
      vehicle.category
    )

    if (selectedPackagePrice === null) {
      return res.status(400).json({
        message: `Price is not configured for ${vehicle.category}. Please contact the admin.`,
      })
    }

    // Check seats for selected vehicle and date
    const bookedSeats = await getBookedSeats(
      vehicle._id,
      dateRange.startDate,
      dateRange.endDate
    )

    const availableSeats = Math.max(
      0,
      vehicle.seatingCapacity - bookedSeats
    )

    if (numberOfTravelers > availableSeats) {
      return res.status(400).json({
        message: `Only ${availableSeats} seats are available for this vehicle on the selected date`,
        availableSeats,
      })
    }

    // Per Trip package amount
    // Traveler count is used only for seat availability
    const vehiclePrice = selectedPackagePrice
    const totalAmount = selectedPackagePrice

    const booking = await Booking.create({
      customer: req.user.id,
      travelPackage: pack._id,
      vehicle: vehicle._id,
      vehicleName: vehicle.name,
      vehiclePrice,
      travelDate: dateRange.startDate,
      travelers: numberOfTravelers,
      totalAmount,
    })

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
      calculation: {
        vehicleCategory: vehicle.category,
        packageAmountPerTrip: selectedPackagePrice,
        travelers: numberOfTravelers,
        totalAmount,
      },
    })
  } catch (error) {
    console.error('Create Booking Error:', error.message)

    res.status(500).json({
      message: error.message,
    })
  }
})

// Customer views their bookings
router.get('/my-bookings', protect, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({
        message: 'Customer access only',
      })
    }

    const bookings = await Booking.find({
      customer: req.user.id,
    })
      .populate('travelPackage')
      .populate('vehicle')
      .sort({ createdAt: -1 })

    res.json(bookings)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
})

// Admin views all bookings
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('customer', 'name email')
      .populate('travelPackage', 'name country vehiclePrices')
      .populate('vehicle')
      .sort({ createdAt: -1 })

    res.json(bookings)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
})

// Admin updates booking status
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid booking ID',
      })
    }

    const { status } = req.body

    if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid booking status',
      })
    }

    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found',
      })
    }

    // Recheck seats if cancelled booking is reactivated
    if (
      booking.status === 'Cancelled' &&
      ['Pending', 'Confirmed'].includes(status)
    ) {
      const dateRange = getDateRange(
        booking.travelDate.toISOString().slice(0, 10)
      )

      const vehicle = await Vehicle.findById(booking.vehicle)

      if (!vehicle || !vehicle.available) {
        return res.status(400).json({
          message: 'Vehicle is unavailable',
        })
      }

      const bookedSeats = await getBookedSeats(
        booking.vehicle,
        dateRange.startDate,
        dateRange.endDate,
        booking._id
      )

      if (bookedSeats + booking.travelers > vehicle.seatingCapacity) {
        return res.status(400).json({
          message: 'Not enough seats available to reactivate this booking',
        })
      }
    }

    booking.status = status
    await booking.save()

    res.json({
      message: 'Booking status updated successfully',
      booking,
    })
  } catch (error) {
    res.status(400).json({
      message: error.message,
    })
  }
})

// Customer cancels their own booking
router.patch('/:id/cancel', protect, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({
        message: 'Customer access only',
      })
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid booking ID',
      })
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      customer: req.user.id,
    })

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found',
      })
    }

    if (booking.status !== 'Pending') {
      return res.status(400).json({
        message: 'Only pending bookings can be cancelled',
      })
    }

    booking.status = 'Cancelled'
    await booking.save()

    res.json({
      message: 'Booking cancelled successfully',
      booking,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
})

module.exports = router
