const mongoose = require('mongoose')

const restaurantSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  role: {
    type: String,
    default: 'Restaurant'  // So you can still check role if needed
  },
  phone: {
    type: String,
    required: true
  },
  cuisineType: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  imageURL: {
    type: String // URL to restaurant image/banner
  },
  rating: {
    type: Number,
    default: 0
  },
  isApproved: {
    type: Boolean,
    default: false // Admin must approve new restaurants
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  numReviews: { 
    type: Number, 
    default: 0 
},
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, 
{ timestamps: true })


restaurantSchema.index({ location: "2dsphere" }) // for geolocation features

module.exports = mongoose.model('Restaurant', restaurantSchema)
