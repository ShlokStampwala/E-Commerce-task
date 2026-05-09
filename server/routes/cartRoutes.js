const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const auth = require("../middleware/authMiddleware");


// ➕ Add to Cart
router.post("/add", auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    const item = {
      productId,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity
    };

    if (!cart) {
      cart = new Cart({
        userId: req.user.id,
        items: [item]
      });
    } else {
      cart.items.push(item);
    }

    await cart.save();

    res.json({ msg: "Added to cart", cart });

  } catch (err) {
    res.status(500).json(err);
  }
});


// 📥 Get Cart
router.get("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    res.json(cart);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;