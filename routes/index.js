const express = require('express');
const router = express.Router();
const customerRoutes = require('./api/customer.routes');

router.use('/customer', customerRoutes);

router.get('/', (req, res) => {
  res.send('Welcome to the API');
});

module.exports = router;
