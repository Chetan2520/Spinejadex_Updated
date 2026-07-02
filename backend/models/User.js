const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  cart: [
    {
      productId: { type: String }, // VS 989 etc.
      title: { type: String },
      price: { type: Number },
      image: { type: String },
      quantity: { type: Number, default: 1 },
    },
  ],
  isAdmin: {
    type: Boolean,
    required: true,
    default: false,
  },
});

module.exports = mongoose.model("User", userSchema);
