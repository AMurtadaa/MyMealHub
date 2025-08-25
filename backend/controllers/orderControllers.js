const Order = require('../models/Order')
const Menu = require('../models/Menu')
const Restaurant = require('../models/Restaurant')
const asyncHandler = require('express-async-handler')
const { nanoid } = require('nanoid')

// @desc    Create a new order
// @route   POST /api/orders
// @access  Customer
const createOrder = asyncHandler(async (req, res) => {
  const { restaurant, items } = req.body
  const user = '682e004d1eb00ad2e87213eb' // TEMPORARY until auth works

  if (!restaurant || !items || !items.length) {
    return res.status(400).json({ message: 'Restaurant and items are required' })
  }

  // Calculate total price
  let totalPrice = 0
  for (const item of items) {
    const menuItem = await Menu.findById(item.menuItem)
    if (!menuItem || !menuItem.isAvailable) {
      return res.status(400).json({ message: `Menu item not available: ${item.menuItem}` })
    }
    totalPrice += menuItem.price * (item.quantity || 1)
  }

  // Generate ticket number
  const ticketNumber = `ORD-${nanoid(6).toUpperCase()}`

  const newOrder = new Order({
    user,
    restaurant,
    items,
    totalPrice,
    ticketNumber
  })

  const savedOrder = await newOrder.save()

  res.status(201).json({ message: 'Order placed', order: savedOrder })
})


// @desc    Get all orders for the logged-in user
// @route   GET /api/orders/my
// @access  Customer
const getMyOrders = asyncHandler(async (req, res) => {
  const userId = '682e004d1eb00ad2e87213eb'
  const orders = await Order.find({ user: userId })
    .populate('restaurant', 'name')
    .populate('items.menuItem', 'name price')

  res.status(200).json(orders)
})

// @desc    Get all orders for a restaurant owned by the user
// @route   GET /api/orders/restaurant
// @access  Owner
const getOrdersForRestaurant = asyncHandler(async (req, res) => {
  const ownerId = '682e0a889697d56f68f13623'
  const restaurant = await Restaurant.findOne({ owner: ownerId })
  if (!restaurant) {
    return res.status(404).json({ message: 'Restaurant not found for owner' })
  }

  const orders = await Order.find({ restaurant: restaurant._id })
    .populate('user', 'username email')
    .populate('items.menuItem', 'name price')

  res.status(200).json(orders)
})

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Owner/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params
  const { status } = req.body

  if (!status) return res.status(400).json({ message: 'Status is required' })

  const order = await Order.findById(id)
  if (!order) return res.status(404).json({ message: 'Order not found' })

  order.status = status
  const updatedOrder = await order.save()

  res.status(200).json({ message: 'Order status updated', order: updatedOrder })
})

// @desc    Cancel an order if it's still pending
// @route   DELETE /api/orders/:id
// @access  Customer
const cancelOrder = asyncHandler(async (req, res) => {
  const { id } = req.params
  const userId = req.user.id

  const order = await Order.findById(id)
  if (!order) return res.status(404).json({ message: 'Order not found' })

  if (order.user.toString() !== userId) {
    return res.status(403).json({ message: 'Not authorized to cancel this order' })
  }

  if (order.status !== 'Pending') {
    return res.status(400).json({ message: 'Only pending orders can be cancelled' })
  }

  await order.deleteOne()

  res.status(200).json({ message: 'Order cancelled' })
})

module.exports = {
  createOrder,
  getMyOrders,
  getOrdersForRestaurant,
  updateOrderStatus,
  cancelOrder
}
