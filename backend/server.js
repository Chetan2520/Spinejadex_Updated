const express = require("express"); // Trigger restart
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");

dotenv.config();
connectDB();

console.log("--- SERVER STARTUP ENV CHECK ---");
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI ? "Loaded" : "MISSING");
console.log(
  "RAZORPAY_KEY_ID:",
  process.env.RAZORPAY_KEY_ID
    ? process.env.RAZORPAY_KEY_ID.substring(0, 10) + "..."
    : "MISSING",
);
console.log("--------------------------------");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://spinejadex.in",
      "http://localhost:5174",
      "https://spinejadex.vercel.app",
    ],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "x-rtb-fingerprint-id"],
    exposedHeaders: ["x-rtb-fingerprint-id"],
  }),
);

app.use(cookieParser());
app.use(express.json());

// --- ROUTES CONNECTION (Yahan galti hoti hai usually) ---
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes")); // Route Connected
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));

// --- ERROR HANDLING MIDDLEWARE ---
// 404 Handler
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Backend Error:", err);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
