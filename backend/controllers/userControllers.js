const bcrypt = require('bcryptjs')
const asyncHandler = require('express-async-handler')
const User = require('../models/User')
const Menu = require('../models/Menu')

const getAllUsers = asyncHandler(async(req, res) =>{
    const users = await User.find().select('-password').lean()
    if(!users?.length) {
        return res.status(400).json({ message: 'No user found'})
    }
    res.json(users)
})

const createNewUser = asyncHandler(async (req, res) => {
  const { username, email, password, role, address, phone } = req.body

  // 1. Validate input
  if (!username || !email || !password || !address || !phone) {
    return res.status(400).json({ message: 'All fields are required' })
  }

  // 2. Check for duplicate username or email
  const duplicateUser = await User.findOne({ $or: [{ username }, { email }] }).lean()
  if (duplicateUser) {
    return res.status(409).json({ message: 'Username or email already exists' })
  }

  // 3. Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // 4. Create and store new user
  const newUser = new User({
    username,
    email,
    password: hashedPassword,
    role: role || 'Customer' // default to Customer if not specified
  })

  try {
    const savedUser = await newUser.save()
    res.status(201).json({ message: `New user ${savedUser.username} created` })
  } catch (error) {
    res.status(500).json({ message: 'User creation failed', error: error.message })
  }
})

// @desc    Update a user
// @route   PATCH /user/:id
// @access  Admin
const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { username, email, role, phone, address, isActive } = req.body;

  // 1. Find the user
  const user = await User.findById(id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  // 2. Apply updates (only if defined)
  if (username !== undefined) user.username = username;
  if (email !== undefined) user.email = email;
  if (role !== undefined) user.role = role;
  if (phone !== undefined) user.phone = phone;
  if (address !== undefined) user.address = address;
  if (isActive !== undefined) user.isActive = isActive;

  // 3. Save
  const updatedUser = await user.save();
  res.status(200).json(updatedUser);
});

const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params

  try {
    const user = await User.findById(id)
    if (!user) return res.status(404).json({ message: 'User not found' })

    // Delete menu items owned by this user, if any
    await Menu.deleteMany({ user: id })

    // Delete user
    await user.deleteOne()

    res.status(200).json({ message: `User ${user.username} and related data deleted` })
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user and linked data', error: error.message })
  }
})

module.exports = {
    getAllUsers,
    createNewUser,
    updateUser,
    deleteUser
}  