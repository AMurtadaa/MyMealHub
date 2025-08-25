const Menu = require('../models/Menu')

// @desc    Create a new menu item
// @route   POST /api/menu
// @access  Owner/Admin
const createMenuItem = async (req, res) => {
  const { restaurant, name, description, price, imageURL, category } = req.body

  if (!restaurant || !name || !price) {
    return res.status(400).json({ message: 'Restaurant, name, and price are required' })
  }

  try {
    const menuItem = new Menu({
      restaurant,
      name,
      description,
      price,
      imageURL,
      category
    })

    const savedItem = await menuItem.save()
    res.status(201).json({ message: 'Menu item created', menu: savedItem })
  } catch (err) {
    res.status(500).json({ message: 'Failed to create menu item', error: err.message })
  }
}

// @desc    Get all menu items (optionally by restaurant)
// @route   GET /api/menu
// @access  Public
const getAllMenuItems = async (req, res) => {
  const { restaurant } = req.query

  try {
    const query = restaurant ? { restaurant } : {}
    const items = await Menu.find(query).populate('restaurant', 'name')

    res.status(200).json(items)
  } catch (err) {
    res.status(500).json({ message: 'Failed to get menu items', error: err.message })
  }
}

// @desc    Get a single menu item by ID
// @route   GET /api/menu/:id
// @access  Public
const getMenuItemById = async (req, res) => {
  const { id } = req.params

  try {
    const item = await Menu.findById(id).populate('restaurant', 'name')
    if (!item) return res.status(404).json({ message: 'Menu item not found' })

    res.status(200).json(item)
  } catch (err) {
    res.status(500).json({ message: 'Failed to get menu item', error: err.message })
  }
}

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Owner/Admin
const updateMenuItem = async (req, res) => {
  const { id } = req.params
  const { name, description, price, imageURL, category, isAvailable } = req.body

  try {
    const item = await Menu.findById(id)
    if (!item) return res.status(404).json({ message: 'Menu item not found' })

    if (name) item.name = name
    if (description) item.description = description
    if (price) item.price = price
    if (imageURL) item.imageURL = imageURL
    if (category) item.category = category
    if (typeof isAvailable === 'boolean') item.isAvailable = isAvailable

    const updatedItem = await item.save()
    res.status(200).json({ message: 'Menu item updated', menu: updatedItem })
  } catch (err) {
    res.status(500).json({ message: 'Failed to update menu item', error: err.message })
  }
}

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Owner/Admin
const deleteMenuItem = async (req, res) => {
  const { id } = req.params

  try {
    const item = await Menu.findById(id)
    if (!item) return res.status(404).json({ message: 'Menu item not found' })

    await item.deleteOne()
    res.status(200).json({ message: `Menu item "${item.name}" deleted` })
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete menu item', error: err.message })
  }
}

module.exports = {
  createMenuItem,
  getAllMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem
}
