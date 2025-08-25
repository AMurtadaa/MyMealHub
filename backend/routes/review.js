const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewsControllers');

// @route GET /api/reviews
router.get('/', reviewController.getReviews);

// @route POST /api/reviews
router.post('/', reviewController.createReview);

module.exports = router;
