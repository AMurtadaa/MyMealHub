const Review = require('../models/Review')
const Restaurant = require('../models/Restaurant')
const asyncHandler = require('express-async-handler')

// @desc    Create a new review
// @route   POST /api/reviews
// @access  Public (for now)
const createReview = asyncHandler(async (req, res) => {
  const { restaurant, user, rating, comment } = req.body

  if (!restaurant || !user || !rating) {
    return res.status(400).json({ message: 'Restaurant, user, and rating are required' })
  }

  const existingRestaurant = await Restaurant.findById(restaurant)
  if (!existingRestaurant) {
    return res.status(404).json({ message: 'Restaurant not found' })
  }
  const review = new Review({
    restaurant,
    user,
    rating,
    comment
  })

  const savedReview = await review.save()

  await Review.calcAverageRating(restaurant)

  res.status(201).json({ message: 'Review submitted', review: savedReview })
})

// @desc    Get all reviews for a restaurant
// @route   GET /api/reviews?restaurant=restaurantId
// @access  Public
const getReviews = asyncHandler(async (req, res) => {
  const { restaurant } = req.query

  if (!restaurant) {
    return res.status(400).json({ message: 'Restaurant ID is required in query' })
  }

  const reviews = await Review.find({ restaurant })
    .populate('user', 'username')
    .sort({ createdAt: -1 })

  res.status(200).json(reviews)
})

module.exports = {
  createReview,
  getReviews
}
