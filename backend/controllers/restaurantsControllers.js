  const Restaurant = require('../models/Restaurant')
  const bcrypt = require('bcryptjs')
  const asyncHandler = require('express-async-handler')


  const getAllRestaurants = asyncHandler(async (req, res) => {
    const restaurants = await Restaurant.aggregate([
      {
        $lookup: {
          from: 'reviews',
          localField: '_id',
          foreignField: 'restaurant',
          as: 'reviews'
        }
      },
      {
        $addFields: {
          reviewsCount: { $size: '$reviews' }
        }
      },
      {
        $project: {
          password: 0,
          reviews: 0
        }
      }
    ])

    res.status(200).json(restaurants)
  })


  // @desc    Get a single restaurant by ID
  // @route   GET /restaurant/:id
  // @access  Public
  const getRestaurantById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const restaurant = await Restaurant.findById(id).select('-password').lean();

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    res.status(200).json(restaurant);
  });


  const registerRestaurant = asyncHandler(async (req, res) => {
    const {
      email,
      password,
      name,
      address,
      phone,
      cuisineType,
      location,
      description,
      imageURL
    } = req.body

    if (!email || !password || !name || !address || !phone || !cuisineType || !location?.coordinates) {
      return res.status(400).json({ message: 'All required fields must be filled' })
    }

    const existing = await Restaurant.findOne({ email })
    if (existing) return res.status(409).json({ message: 'Email already in use' })

    const hashedPwd = await bcrypt.hash(password, 10)

    const restaurant = await Restaurant.create({
      email,
      password: hashedPwd,
      name,
      address,
      phone,
      cuisineType,
      location,
      description,
      imageURL
    })

    res.status(201).json({ message: 'Restaurant registered successfully' })
  })

  const updateRestaurant = asyncHandler(async (req, res) => {
    const { id } = req.params
    const { name, email, address, phone, password, cuisineType, description } = req.body

    const restaurant = await Restaurant.findById(id)
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' })

    if (name) restaurant.name = name
    if (address) restaurant.address = address
    if (phone) restaurant.phone = phone
    if (cuisineType) restaurant.cuisineType = cuisineType
    if (description) restaurant.description = description

    if (email && email !== restaurant.email) {
      const emailExists = await Restaurant.findOne({ email })
      if (emailExists) return res.status(409).json({ message: 'Email already in use by another restaurant' })
      restaurant.email = email
    }

    if (password) {
      restaurant.password = await bcrypt.hash(password, 10)
    }

    try {
      const updatedRestaurant = await restaurant.save()
      res.status(200).json({ message: `Restaurant ${updatedRestaurant.name} updated` })
    } catch (error) {
      res.status(500).json({ message: 'Update failed', error: error.message })
    }
  })

  module.exports = {
    registerRestaurant,
    getAllRestaurants,
    updateRestaurant,
    getRestaurantById
  }