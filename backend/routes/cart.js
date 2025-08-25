const express = require('express')
const router = express.Router()
const cartController = require('../controllers/cartControllers')

// Get user's cart
router.get('/', cartController.getCart)

// Add item to cart
router.post('/', cartController.addToCart)

// Update item quantity
router.patch('/:itemId', cartController.updateCartItem)

// Remove item from cart
router.delete('/:itemId', cartController.removeFromCart)

// Clear the entire cart
router.delete('/', cartController.clearCart)

module.exports = router
