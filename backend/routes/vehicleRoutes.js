
const express = require('express')
const router = express.Router()
const streamifier = require('streamifier')

const cloudinary = require('../config/cloudinary')
const upload = require('../middleware/uploadMiddleware')
const Vehicle = require('../models/Vehicle')
const { protect, adminOnly } = require('../middleware/authMiddleware')
const mongoose = require('mongoose')

// Check valid MongoDB ID
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

// Upload one image to Cloudinary
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'harishsakthi/vehicles',
        resource_type: 'image',
      },
      (error, result) => {
        if (error) return reject(error)

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        })
      }
    )

    streamifier.createReadStream(file.buffer).pipe(stream)
  })
}

// Delete image from Cloudinary
const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return

  const result = await cloudinary.uploader.destroy(publicId)

  if (result.result !== 'ok' && result.result !== 'not found') {
    throw new Error('Cloudinary image deletion failed')
  }
}

// Get all available vehicles (Customer)
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ available: true })
      .sort({ createdAt: -1 })

    res.status(200).json(vehicles)
  } catch (error) {
    console.error('Fetch Vehicles Error:', error.message)

    res.status(500).json({
      message: 'Failed to fetch vehicles',
    })
  }
})

// Get all vehicles (Admin)
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 })

    res.status(200).json(vehicles)
  } catch (error) {
    console.error('Admin Fetch Vehicles Error:', error.message)

    res.status(500).json({
      message: 'Failed to fetch vehicles',
    })
  }
})

// Add new vehicle
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      seatingCapacity,
      airConditioned,
      facilities,
      available,
    } = req.body

    const vehicle = await Vehicle.create({
      name,
      category,
      description,
      seatingCapacity,
      airConditioned,
      facilities,
      available,
    })

    res.status(201).json({
      message: 'Vehicle added successfully',
      vehicle,
    })
  } catch (error) {
    console.error('Add Vehicle Error:', error.message)

    res.status(400).json({
      message: 'Failed to add vehicle',
      error: error.message,
    })
  }
})

// Update vehicle
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid vehicle ID',
      })
    }

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )

    if (!vehicle) {
      return res.status(404).json({
        message: 'Vehicle not found',
      })
    }

    res.status(200).json({
      message: 'Vehicle updated successfully',
      vehicle,
    })
  } catch (error) {
    console.error('Update Vehicle Error:', error.message)

    res.status(400).json({
      message: 'Failed to update vehicle',
      error: error.message,
    })
  }
})

// Delete vehicle and its Cloudinary images
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid vehicle ID',
      })
    }

    const vehicle = await Vehicle.findById(req.params.id)

    if (!vehicle) {
      return res.status(404).json({
        message: 'Vehicle not found',
      })
    }

    // Delete all images from Cloudinary
    for (const image of vehicle.images) {
      await deleteFromCloudinary(image.publicId)
    }

    await vehicle.deleteOne()

    res.status(200).json({
      message: 'Vehicle and its images deleted successfully',
    })
  } catch (error) {
    console.error('Delete Vehicle Error:', error.message)

    res.status(500).json({
      message: 'Failed to delete vehicle',
      error: error.message,
    })
  }
})

// Upload multiple vehicle images
router.post(
  '/:id/images',
  protect,
  adminOnly,
  upload.array('images', 10),
  async (req, res) => {
    try {
      if (!isValidId(req.params.id)) {
        return res.status(400).json({
          message: 'Invalid vehicle ID',
        })
      }

      const vehicle = await Vehicle.findById(req.params.id)

      if (!vehicle) {
        return res.status(404).json({
          message: 'Vehicle not found',
        })
      }

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          message: 'Please select at least one image',
        })
      }

      const uploadedImages = []

      try {
        for (const file of req.files) {
          const image = await uploadToCloudinary(file)
          uploadedImages.push(image)
        }

        vehicle.images.push(...uploadedImages)
        await vehicle.save()

        res.status(200).json({
          message: 'Images uploaded successfully',
          images: vehicle.images,
        })
      } catch (uploadError) {
        // Roll back Cloudinary uploads if saving fails
        for (const image of uploadedImages) {
          try {
            await deleteFromCloudinary(image.publicId)
          } catch (deleteError) {
            console.error('Cloudinary Rollback Error:', deleteError.message)
          }
        }

        throw uploadError
      }
    } catch (error) {
      console.error('Vehicle Image Upload Error:', error)

      res.status(500).json({
        message: 'Image upload failed',
        error: error.message,
      })
    }
  }
)

// Delete an individual vehicle image
router.delete(
  '/:id/images/:imageId',
  protect,
  adminOnly,
  async (req, res) => {
    try {
      if (
        !isValidId(req.params.id) ||
        !isValidId(req.params.imageId)
      ) {
        return res.status(400).json({
          message: 'Invalid vehicle or image ID',
        })
      }

      const vehicle = await Vehicle.findById(req.params.id)

      if (!vehicle) {
        return res.status(404).json({
          message: 'Vehicle not found',
        })
      }

      const image = vehicle.images.id(req.params.imageId)

      if (!image) {
        return res.status(404).json({
          message: 'Image not found',
        })
      }

      await deleteFromCloudinary(image.publicId)

      image.deleteOne()
      await vehicle.save()

      res.status(200).json({
        message: 'Vehicle image deleted successfully',
        images: vehicle.images,
      })
    } catch (error) {
      console.error('Delete Vehicle Image Error:', error.message)

      res.status(500).json({
        message: 'Failed to delete vehicle image',
        error: error.message,
      })
    }
  }
)

module.exports = router
