const express = require('express');
const path = require('path');
const { calculateBill } = require('./bill');

const app = express();

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'UP' });
});

app.get('/api/bill', (req, res) => {
  try {
    const price = Number(req.query.price);
    const quantity = Number(req.query.quantity);

    res.json(calculateBill(price, quantity));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = app;