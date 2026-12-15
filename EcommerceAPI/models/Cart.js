const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, 'userName is mandatory'],
    trim: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'productId is mandatory']
  },
  quantity: {
    type: Number,
    required: [true, 'quantity is mandatory'],
    min: [1, 'Quantity must be at least 1'],
    default: 1
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Cart', cartSchema);