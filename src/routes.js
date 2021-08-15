const express = require('express');
const router = express.Router();

// Products routes
const productsController = require('./resources/products/products.controller');
router.get('/products/:name', productsController.findByName);

// Orders routes
const ordersController = require('./resources/orders/orders.controller');
router.post('/orders', ordersController.create);
router.get('/orders', ordersController.getAll);
router.get('/orders/:id', ordersController.findById);

module.exports = router;