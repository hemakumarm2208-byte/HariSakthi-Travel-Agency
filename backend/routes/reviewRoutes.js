
const express = require('express')
const mongoose = require('mongoose')

const Review = require('../models/Review')
const Booking = require('../models/Booking')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

// Customer submits a review
router.post('/', protect, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Customer access only' })
    }

    const { bookingId, rating, comment } = req.body

    if (!mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({ message: 'Invalid booking ID' })
    }

    const numericRating = Number(rating)

    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' })
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({ message: 'Please enter your review' })
    }

    const booking = await Booking.findOne({
      _id: bookingId,
      customer: req.user.id,
    })

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' })
    }

    if (booking.status !== 'Confirmed') {
      return res.status(400).json({
        message: 'Only confirmed bookings can be reviewed',
      })
    }

    if (booking.travelDate >= new Date()) {
      return res.status(400).json({
        message: 'You can review after completing your trip',
      })
    }

    const existingReview = await Review.findOne({ booking: bookingId })

    if (existingReview) {
      return res.status(400).json({
        message: 'You have already reviewed this booking',
      })
    }

    const review = await Review.create({
      customer: req.user.id,
      travelPackage: booking.travelPackage,
      booking: booking._id,
      rating: numericRating,
      comment: comment.trim(),
    })

    res.status(201).json({
      message: 'Review submitted successfully',
      review,
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'You have already reviewed this booking',
      })
    }

    res.status(500).json({ message: error.message })
  }
})

// Public: Get published reviews
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find({ status: 'Published' })
      .populate('customer', 'name')
      .populate('travelPackage', 'name country')
      .sort({ createdAt: -1 })

    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Customer: Get their own reviews
router.get('/my-reviews', protect, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Customer access only' })
    }

    const reviews = await Review.find({ customer: req.user.id })
      .populate('travelPackage', 'name country')
      .sort({ createdAt: -1 })

    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Admin: Get all reviews
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('customer', 'name email')
      .populate('travelPackage', 'name country')
      .sort({ createdAt: -1 })

    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Admin: Hide or publish a review
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body

    if (!['Published', 'Hidden'].includes(status)) {
      return res.status(400).json({ message: 'Invalid review status' })
    }

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )

    if (!review) {
      return res.status(404).json({ message: 'Review not found' })
    }

    res.json({
      message: 'Review status updated successfully',
      review,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Admin: Delete a review
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)

    if (!review) {
      return res.status(404).json({ message: 'Review not found' })
    }

    res.json({ message: 'Review deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
