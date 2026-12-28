
const mongoose = require('mongoose')

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },

    // Old field retained for existing website compatibility
    price: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Vehicle-wise package price (Per Trip)
    vehiclePrices: {
      car: {
        type: Number,
        default: 0,
        min: 0,
      },
      van: {
        type: Number,
        default: 0,
        min: 0,
      },
      bus: {
        type: Number,
        default: 0,
        min: 0,
      },
      tempoTraveller: {
        type: Number,
        default: 0,
        min: 0,
      },
    },

    category: {
      type: String,
      enum: ['Domestic', 'International'],
      required: true,
    },
    image: {
      type: String,
      default: '',
    },
    imagePublicId: {
      type: String,
      default: '',
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Package', packageSchema)
