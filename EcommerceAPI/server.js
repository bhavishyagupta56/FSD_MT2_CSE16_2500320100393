const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
const productRoutes = require('./routes/Productroutes');
const cartRoutes = require('./routes/Cartroutes'); // match your exact filename
const orderRoutes = require('./routes/orderRoutes');

app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/ecommerce')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send("E-Commerce API Running");
});

app.listen(3005, () => {
    console.log("Server running on port 3005");
});