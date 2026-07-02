const User = require("../models/User");

exports.addToCart = async (req, res) => {
  try {
    const { productId, title, price, image } = req.body;
    const userId = req.user; // Auth middleware se aayega
 
    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check agar item pehle se hai
    const itemIndex = user.cart.findIndex(
      (item) => item.productId === productId
    );

    if (itemIndex > -1) {
      user.cart[itemIndex].quantity += 1;
    } else {
      user.cart.push({ productId, title, price, image, quantity: 1 });
    }

    await user.save();
    res.status(200).json(user.cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user.cart);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.removeCartItem = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user;
    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.cart = user.cart.filter((item) => item.productId !== productId);
    await user.save();
    res.status(200).json(user.cart);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user;
    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const itemIndex = user.cart.findIndex(
      (item) => item.productId === productId
    );
    if (itemIndex > -1) {
      if (quantity > 0) {
        user.cart[itemIndex].quantity = quantity;
      } else {
        // Remove if quantity is 0 or less
        user.cart.splice(itemIndex, 1);
      }
      await user.save();
      res.status(200).json(user.cart);
    } else {
      res.status(404).json({ message: "Item not found in cart" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
