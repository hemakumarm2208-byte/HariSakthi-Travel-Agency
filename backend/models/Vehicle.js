
const mongoose = require('mongoose')

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ['Car', 'Bus', 'Van', 'Tempo Traveller'],
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    seatingCapacity: {
      type: Number,
      min: 1,
      required: true,
    },

    airConditioned: {
      type: String,
      enum: ['AC', 'Non-AC', 'Not specified'],
      default: 'Not specified',
    },

    facilities: [
      {
        type: String,
        trim: true,
      },
    ],

    images: [
      {
        url: {
          type: String,
          required: true,
        },
        publicId: {
          type: String,
          required: true,
        },
      },
    ],

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Vehicle', vehicleSchema)
