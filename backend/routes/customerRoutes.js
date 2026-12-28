
const express = require('express')
const User = require('../models/User')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

// Admin views all registered customers
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const customers = await User.find({ role: 'customer' })
      .select('-password')
      .sort({ createdAt: -1 })

    res.json(customers)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
