const express = require('express')
const router = express.Router()
const orderController = require('../controllers/orderControllers')

// Place a new order
router.post('/', orderController.createOrder)

// Get all orders for current user
router.get('/my', orderController.getMyOrders)

// Get all orders for a restaurant (owner)
router.get('/restaurant', orderController.getOrdersForRestaurant)

// Update order status
router.patch('/:id/status', orderController.updateOrderStatus)

// Cancel an order
router.delete('/:id', orderController.cancelOrder)

module.exports = router
