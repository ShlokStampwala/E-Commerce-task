const express = require('express')
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
mongoose.connect("mongodb+srv://shlok30stamwala09_db_user:YeWkhxM3ed2xH33J@smartcart.malfhjc.mongodb.net/?appName=SmartCart")

.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("SmartCart API Running");
});
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.listen(5000, () => console.log("Server running on 5000"));