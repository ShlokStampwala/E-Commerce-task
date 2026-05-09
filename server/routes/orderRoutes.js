const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const auth = require("../middleware/authMiddleware");


// 🧾 Place Order
router.post("/place", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    const order = new Order({
      userId: req.user.id,
      items: cart.items,
      total: 0 // we’ll improve later
    });

    await order.save();

    // clear cart
    await Cart.findOneAndDelete({ userId: req.user.id });

    res.json({ msg: "Order placed", order });

  } catch (err) {
    res.status(500).json(err);
  }
});


// 📦 Get My Orders
router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;