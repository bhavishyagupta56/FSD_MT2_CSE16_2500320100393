const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  stock: { type: Number, required: true, min: 0, default: 0 },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
