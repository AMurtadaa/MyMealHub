const express = require('express')
const router = express.Router()
const menuController = require('../controllers/menuControllers')

// Routes for collection (e.g., GET all, POST new)
router.route('/')
  .get(menuController.getAllMenuItems)
  .post(menuController.createMenuItem)

// Routes for individual menu item (e.g., GET one, UPDATE one, DELETE one)
router.route('/:id')
  .get(menuController.getMenuItemById)
  .put(menuController.updateMenuItem)
  .delete(menuController.deleteMenuItem)

module.exports = router
