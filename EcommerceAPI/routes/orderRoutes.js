const express = require('express');
const router = express.Router();
const Order = require('../models/Orders');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

router.post('/', async (req, res) => {
  try {
    const { userName } = req.body;
    if (!userName) {
      return res.status(400).json({ message: 'userName is required' });
    }

    const cartItems = await Cart.find({ userName }).populate('productId');
    if (!cartItems.length) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let totalAmount = 0;
    const products = [];

    for (const item of cartItems) {
      const product = item.productId;
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.productName}` });
      }

      product.stock -= item.quantity;
      await product.save();

      totalAmount += product.price * item.quantity;
      products.push({
        productId: product._id,
        productName: product.productName,
        price: product.price,
        quantity: item.quantity
      });
    }

    const order = await Order.create({
      userName,
      products,
      totalAmount
    });

    await Cart.deleteMany({ userName });

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.status(200).json(order);
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

module.exports = router;
