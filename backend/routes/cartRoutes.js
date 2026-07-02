const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
} = require("../controllers/cartController");

// Path banega: /api/cart + /add
router.post("/add", protect, addToCart);

// Path banega: /api/cart
router.get("/", protect, getCart);

router.put("/update", protect, updateCartItem);
router.post("/remove", protect, removeCartItem);

module.exports = router;
