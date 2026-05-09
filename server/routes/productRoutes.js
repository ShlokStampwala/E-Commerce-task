const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const auth = require("../middleware/authMiddleware");


// ➕ Add Product (Admin only)
router.post("/add", auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ msg: "Access denied" });
    }

    const product = new Product(req.body);
    await product.save();

    res.json({ msg: "Product added", product });

  } catch (err) {
    res.status(500).json(err);
  }
});


// 📥 Get All Products (Public)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json(err);
  }
});


// ❌ Delete Product (Admin only)
router.delete("/:id", auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ msg: "Access denied" });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({ msg: "Product deleted" });

  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;