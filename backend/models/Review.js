const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Static method to calculate average rating
reviewSchema.statics.calcAverageRating = async function (restaurantId) {
  const result = await this.aggregate([
    {  $match: { restaurant: new mongoose.Types.ObjectId(restaurantId) } },
    { $group: {
      _id: '$restaurant',
      avgRating: { $avg: '$rating' },
      numReviews: { $sum: 1 }
    }}
  ]);

  const rating = result[0]?.avgRating || 0;
  const numReviews = result[0]?.numReviews || 0;

  await mongoose.model('Restaurant').findByIdAndUpdate(restaurantId, {
    rating: rating.toFixed(2),
    numReviews
  });
  const updated = await mongoose.model('Restaurant').findByIdAndUpdate(restaurantId)
  // console.log('updated:', updated)
  // console.log(result)
};

module.exports = mongoose.model('Review', reviewSchema);
