
const express = require('express')
const Message = require('../models/Message')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

// Customer sends a message
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: 'Please fill in all fields',
      })
    }

    const newMessage = await Message.create({
      name,
      email,
      subject,
      message,
    })

    res.status(201).json({
      message: 'Your message has been sent successfully!',
      data: newMessage,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
})

// Admin views all messages
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 })
    res.json(messages)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
})

// Admin marks message as read
router.patch('/:id/read', protect, adminOnly, async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { status: 'Read' },
      { new: true }
    )

    if (!message) {
      return res.status(404).json({
        message: 'Message not found',
      })
    }

    res.json({
      message: 'Message marked as read',
      data: message,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
})

module.exports = router
