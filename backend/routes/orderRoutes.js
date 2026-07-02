const express = require("express");
const router = express.Router();
const {
  getAllOrders,
  addOrderItems,
} = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

// Note: In a real app, you'd want an 'admin' middleware too.
// For now, assuming 'protect' allows logged-in users (maybe check for admin role if defined)
router.route("/").post(protect, addOrderItems).get(protect, getAllOrders);

module.exports = router;
