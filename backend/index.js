const express = require('express');
const app = express();
const port = process.env.PORT || 3001;
const productRoutes = require('./routes/products');

// Middleware to parse JSON
app.use(express.json());

// API Routes
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send('Sales App API is running...');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
