const mongoose = require('mongoose')

const menuItemSchema = new mongoose.Schema({
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String
  },
  price: {
    type: Number,
    required: true
  },
  imageURL: {
    type: String // optional image link for the dish
  },
  category: {
    type: String, // e.g. 'Drinks', 'Main', 'Desserts'
    default: 'Uncategorized'
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model('MenuItem', menuItemSchema)
