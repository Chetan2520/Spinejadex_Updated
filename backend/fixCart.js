const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const cleanCart = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Find users who have the placeholder ID in their cart
    // Note: We search by string match because it's stored as a string in the array if validation wasn't strict or it was mixed
    const users = await User.find({
      "cart.productId": "REPLACE_WITH_VALID_BACKEND_ID_FOR_VS987",
    });

    console.log(`Found ${users.length} users with invalid cart items.`);

    for (const user of users) {
      console.log(`Cleaning cart for user: ${user.email}`);
      // Filter out the bad item
      user.cart = user.cart.filter(
        (item) => item.productId !== "REPLACE_WITH_VALID_BACKEND_ID_FOR_VS987"
      );
      await user.save();
      console.log(`Cleaned.`);
    }

    console.log("Cart cleanup complete.");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

cleanCart();
