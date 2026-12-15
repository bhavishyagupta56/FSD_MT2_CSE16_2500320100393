const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// POST /api/cart - Add a product to cart (or increment if same userName + productId exists)
router.post('/', async (req, res) => {
  try {
    const { userName, productId, quantity = 1 } = req.body;

    if (!userName || !productId) {
      return res.status(400).json({ message: 'userName and productId are required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const existingItem = await Cart.findOne({ userName, productId });
    if (existingItem) {
      existingItem.quantity += Number(quantity);
      existingItem.addedAt = Date.now();
      await existingItem.save();
      return res.status(200).json(existingItem);
    }

    const cartItem = await Cart.create({
      userName,
      productId,
      quantity: Number(quantity)
    });

    res.status(201).json(cartItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/cart/:userName - Retrieve cart items of a user
router.get('/:userName', async (req, res) => {
  try {
    const items = await Cart.find({ userName: req.params.userName }).populate('productId');
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/cart/:id - Update product quantity (by cart item _id)
router.put('/:id', async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity === undefined || Number(quantity) < 1) {
      return res.status(400).json({ message: 'quantity must be at least 1' });
    }

    const updatedItem = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity: Number(quantity) },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.status(200).json(updatedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/cart/:id - Remove an item from cart (by cart item _id)
router.delete('/:id', async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.status(200).json({ message: 'Item removed from cart' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
