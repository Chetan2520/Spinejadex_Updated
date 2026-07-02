const Razorpay = require("razorpay");
const crypto = require("crypto");
require("dotenv").config(); // Explicitly load .env to be 100% sure

// Fallback to provided keys if .env fails (Ensures immediate fix)
const KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_live_RjzexOt0crpGKm";
const KEY_SECRET =
  process.env.RAZORPAY_KEY_SECRET || "IGmDJgPiv9xV8tWpHrQbWaNz";
 
// @desc    Create a Razorpay order
// @route   POST /api/payment/create-order
// @access  Private
const createRazorpayOrder = async (req, res) => {
  const { amount, currency = "INR" } = req.body;

  console.log("Create Order Request Body:", req.body);
  console.log("Using Key ID:", KEY_ID); // Debug log

  if (!KEY_ID || !KEY_SECRET) {
    console.error("Razorpay Keys Missing!");
    return res
      .status(500)
      .json({ message: "Server configuration error: Razorpay keys missing" });
  }

  if (!amount) {
    return res.status(400).json({ message: "Amount is required" });
  }

  try {
    // Initialize Razorpay
    const razorpay = new Razorpay({
      key_id: KEY_ID,
      key_secret: KEY_SECRET,
    });

    const options = {
      amount: Math.round(amount * 100), // Amount in paise
      currency,
      receipt: `receipt_${Date.now()}`,
    };

    console.log("Creating Razorpay Order with options:", options);
    const order = await razorpay.orders.create(options);

    console.log("Razorpay Order Created Successfully:", order);
    res.json(order);
  } catch (error) {
    console.error("Razorpay Order Error Details:", error);

    // Handle Razorpay specific errors
    if (
      error.statusCode === 400 &&
      error.error &&
      error.error.code === "BAD_REQUEST_ERROR"
    ) {
      return res.status(400).json({
        message:
          "Payment Failed: Amount exceeds Razorpay's transaction limit for this account.",
        error: error.error.description,
      });
    }

    res.status(500).json({
      message: "Failed to create order",
      error: error.message,
      details: error.error,
    });
  }
};

// @desc    Verify Razorpay payment
// @route   POST /api/payment/verify-payment
// @access  Private
const verifyRazorpayPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", KEY_SECRET)
    .update(body.toString())
    .digest("hex");

  const isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {
    // Database update logic can go here if needed,
    // but usually we do it in the order creation/update flow.
    res.json({ success: true, message: "Payment verified successfully" });
  } else {
    res.status(400).json({ success: false, message: "Invalid signature" });
  }
};

module.exports = { createRazorpayOrder, verifyRazorpayPayment };
