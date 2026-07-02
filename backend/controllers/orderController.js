const Order = require("../models/Order");
const fs = require("fs");
const path = require("path");

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "id name email") // Populate user details
      .sort({ createdAt: -1 }); // Newest first
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paymentResult,
    isPaid,
    paidAt,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error("No order items");
    return;
  } else {
    try {
      const order = new Order({
        orderItems,
        user: req.user,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        paymentResult,
        isPaid,
        paidAt,
      });

      const createdOrder = await order.save();
      res.status(201).json(createdOrder);
    } catch (error) {
      console.error("Order Creation Error:", error);

      // Log to file for deep inspection
      const logMsg = `[${new Date().toISOString()}] Error: ${
        error.message
      }\nStack: ${error.stack}\nPayload: ${JSON.stringify(
        req.body,
      )}\nUser: ${JSON.stringify(req.user)}\n\n`;
      fs.appendFileSync(path.join(__dirname, "../error_log.txt"), logMsg);

      res.status(500).json({
        message: "Failed to create order",
        error: error.message,
        details: "Check backend/error_log.txt for full details",
      });
    }
  }
};

module.exports = {
  addOrderItems,
  getAllOrders,
};
