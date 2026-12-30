// Business logic is kept separate so that it can be unit tested
const GST_RATE = 0.05;

function calculateBill(price, quantity) {
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error('Price must be a positive number');
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error('Quantity must be a positive whole number');
  }

  const subtotal = price * quantity;
  const gst = Number((subtotal * GST_RATE).toFixed(2));
  const total = Number((subtotal + gst).toFixed(2));

  return { subtotal, gst, total };
}

module.exports = { calculateBill };