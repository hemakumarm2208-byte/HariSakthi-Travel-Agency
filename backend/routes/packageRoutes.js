
const express = require('express')
const router = express.Router()
const streamifier = require('streamifier')
const mongoose = require('mongoose')

const Package = require('../models/Package')
const cloudinary = require('../config/cloudinary')
const upload = require('../middleware/uploadMiddleware')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

// Validate vehicle prices
const getVehiclePrices = (prices) => {
  if (!prices || typeof prices !== 'object') {
    throw new Error('Please provide all vehicle prices')
  }

  const keys = ['car', 'van', 'bus', 'tempoTraveller']
  const result = {}

  for (const key of keys) {
    const value = prices[key]

    if (
      value === undefined ||
      value === null ||
      value === '' ||
      !Number.isFinite(Number(value)) ||
      Number(value) < 0
    ) {
      throw new Error(`Please enter a valid ${key} price`)
    }

    result[key] = Number(value)
  }

  return result
}

// Upload image to Cloudinary
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'harishsakthi/packages',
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

// Get all available packages
router.get('/', async (req, res) => {
  try {
    const packages = await Package.find({ available: true })
      .sort({ createdAt: -1 })

    res.json(packages)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get one package
router.get('/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid package ID' })
    }

    const pack = await Package.findOne({
      _id: req.params.id,
      available: true,
    })

    if (!pack) {
      return res.status(404).json({ message: 'Package not found' })
    }

    res.json(pack)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Admin: Add package
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const {
      name,
      country,
      description,
      duration,
      category,
      image,
      imagePublicId,
    } = req.body

    if (!name || !country || !description || !duration || !category) {
      return res.status(400).json({
        message: 'Please provide all required package details',
      })
    }

    const vehiclePrices = getVehiclePrices(req.body.vehiclePrices)

    const pack = await Package.create({
      name,
      country,
      description,
      duration,
      price: 0,
      vehiclePrices,
      category,
      image: image || '',
      imagePublicId: imagePublicId || '',
    })

    res.status(201).json({
      message: 'Package added successfully',
      package: pack,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Admin: Update package
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid package ID' })
    }

    const pack = await Package.findById(req.params.id)

    if (!pack) {
      return res.status(404).json({ message: 'Package not found' })
    }

    const {
      name,
      country,
      description,
      duration,
      category,
      image,
      imagePublicId,
    } = req.body

    if (req.body.vehiclePrices !== undefined) {
      pack.vehiclePrices = getVehiclePrices(req.body.vehiclePrices)
    }

    pack.name = name ?? pack.name
    pack.country = country ?? pack.country
    pack.description = description ?? pack.description
    pack.duration = duration ?? pack.duration
    pack.category = category ?? pack.category

    // Replace image only when a new image is provided
    if (image !== undefined && image !== pack.image) {
      const oldPublicId = pack.imagePublicId

      pack.image = image
      pack.imagePublicId = imagePublicId || ''

      await pack.save()

      if (oldPublicId) {
        try {
          await deleteFromCloudinary(oldPublicId)
        } catch (deleteError) {
          console.error(
            'Old package image deletion error:',
            deleteError.message
          )
        }
      }

      return res.json({
        message: 'Package updated successfully',
        package: pack,
      })
    }

    await pack.save()

    res.json({
      message: 'Package updated successfully',
      package: pack,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Admin: Delete package
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid package ID' })
    }

    const pack = await Package.findById(req.params.id)

    if (!pack) {
      return res.status(404).json({ message: 'Package not found' })
    }

    if (pack.imagePublicId) {
      try {
        await deleteFromCloudinary(pack.imagePublicId)
      } catch (deleteError) {
        console.error(
          'Package image deletion error:',
          deleteError.message
        )
      }
    }

    await pack.deleteOne()

    res.json({ message: 'Package deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Admin: Upload package image
router.post(
  '/:id/image',
  protect,
  adminOnly,
  upload.single('image'),
  async (req, res) => {
    try {
      if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid package ID' })
      }

      const pack = await Package.findById(req.params.id)

      if (!pack) {
        return res.status(404).json({ message: 'Package not found' })
      }

      if (!req.file) {
        return res.status(400).json({
          message: 'Please select an image',
        })
      }

      const uploadedImage = await uploadToCloudinary(req.file)

      const oldPublicId = pack.imagePublicId

      pack.image = uploadedImage.url
      pack.imagePublicId = uploadedImage.publicId

      try {
        await pack.save()
      } catch (saveError) {
        await deleteFromCloudinary(uploadedImage.publicId)
        throw saveError
      }

      if (oldPublicId) {
        try {
          await deleteFromCloudinary(oldPublicId)
        } catch (deleteError) {
          console.error(
            'Old image deletion error:',
            deleteError.message
          )
        }
      }

      res.json({
        message: 'Package image uploaded successfully',
        image: pack.image,
        imagePublicId: pack.imagePublicId,
      })
    } catch (error) {
      console.error('Package Image Upload Error:', error.message)

      res.status(500).json({
        message: 'Image upload failed',
        error: error.message,
      })
    }
  }
)

module.exports = router
