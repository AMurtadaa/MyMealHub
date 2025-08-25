const Cart = require('../models/Cart')
const asyncHandler = require('express-async-handler')
const mongoose = require('mongoose')

// TEMPORARY hardcoded user
const userId = new mongoose.Types.ObjectId('682e004d1eb00ad2e87213eb')

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Public (temporarily)
const getCart = asyncHandler(async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: userId }).populate({
      path: 'items.menuItem',
      populate: {
        path: 'restaurant',
        select: '_id name'
      },
      select: 'name price imageURL restaurant'
    })


    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' })
    }

    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// @desc    Add item to cart or update quantity
// @route   POST /api/cart
// @access  Public (temporarily)
const addToCart = asyncHandler(async (req, res) => {
  const { menuItem, quantity } = req.body
  if (!menuItem || !quantity) return res.status(400).json({ message: 'menuItem and quantity required' })

  let cart = await Cart.findOne({ user: userId })
  if (!cart) {
    cart = new Cart({ user: userId, items: [{ menuItem, quantity }] })
  } else {
    const existing = cart.items.find(i => i.menuItem.toString() === menuItem)
    if (existing) {
      existing.quantity += quantity
    } else {
      cart.items.push({ menuItem, quantity })
    }
  }

  await cart.save()
  res.status(200).json({ message: 'Cart updated', cart })
})

// @desc    Update quantity
// @route   PATCH /api/cart/:itemId
// @access  Public
const updateCartItem = asyncHandler(async (req, res) => {
  const { itemId } = req.params
  const { quantity } = req.body
  const cart = await Cart.findOne({ user: userId })
  const item = cart.items.id(itemId)
  if (!item) return res.status(404).json({ message: 'Item not found' })
  item.quantity = quantity
  await cart.save()
  res.json(cart)
})

// @desc    Remove item
// @route   DELETE /api/cart/:itemId
// @access  Public
const removeFromCart = asyncHandler(async (req, res) => {
  const { itemId } = req.params
  const cart = await Cart.findOne({ user: userId })
  cart.items = cart.items.filter(i => i._id.toString() !== itemId)
  await cart.save()
  res.json({ message: 'Item removed', cart })
})

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Public
const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: userId })
  cart.items = []
  await cart.save()
  res.json({ message: 'Cart cleared', cart })
})

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
}
