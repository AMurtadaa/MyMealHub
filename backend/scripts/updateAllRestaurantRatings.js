require('dotenv').config() // <-- loads .env file

const mongoose = require('mongoose')
const Restaurant = require('../models/Restaurant')
const Review = require('../models/Review')

const updateAllRatings = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    const restaurants = await Restaurant.find()

    for (const restaurant of restaurants) {
      const reviews = await Review.find({ restaurant: restaurant._id })
      const numReviews = reviews.length
      const avgRating = numReviews
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / numReviews
        : 0

      restaurant.rating = avgRating
      restaurant.numReviews = numReviews
      await restaurant.save()

      console.log(`✅ Updated ${restaurant.name}: ⭐ ${avgRating.toFixed(2)} (${numReviews} reviews)`)
    }

    mongoose.disconnect()
  } catch (err) {
    console.error('❌ Error updating ratings:', err)
  }
}

updateAllRatings()
