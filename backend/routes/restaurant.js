const express = require('express')
const router = express.Router()
const restaurantController = require('../controllers/restaurantsControllers')


router.post('/register', restaurantController.registerRestaurant)
router.get('/all', restaurantController.getAllRestaurants)

router.patch('/:id', restaurantController.updateRestaurant)
router.get('/:id', restaurantController.getRestaurantById)

module.exports = router
