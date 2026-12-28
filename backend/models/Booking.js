
const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    travelPackage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Package',
      required: true,
    },

    // Customer selected vehicle
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: true,
    },

    // Vehicle price for the entire trip
    vehiclePrice: {
      type: Number,
      required: true,
      min: 0,
    },

    // Save vehicle name as a snapshot
    vehicleName: {
      type: String,
      required: true,
      trim: true,
    },

    travelDate: {
      type: Date,
      required: true,
    },

    travelers: {
      type: Number,
      required: true,
      min: 1,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
)

// Helps find bookings for a vehicle and travel date
bookingSchema.index({
  vehicle: 1,
  travelDate: 1,
  status: 1,
})

module.exports = mongoose.model('Booking', bookingSchema)
