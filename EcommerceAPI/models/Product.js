const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, 'Product name is mandatory'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is mandatory'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is mandatory'],
    validate: {
    validator: (v) => v > 0,
    message: 'Price must be greater than zero'
  } 
  },
  stock: {
    type: Number,
    required: [true, 'Stock is mandatory'],
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  description: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);