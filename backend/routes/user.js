const express = require('express')
const router = express.Router()
const userController = require('../controllers/userControllers')

// GET all users & CREATE new user
router.route('/')
  .get(userController.getAllUsers)
  .post(userController.createNewUser)

// PATCH and DELETE a user by ID
router.route('/:id')
  .patch(userController.updateUser)
  .delete(userController.deleteUser)

module.exports = router