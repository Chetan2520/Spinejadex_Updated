const mongoose = require("mongoose");
const dotenv = require("dotenv");
const users = require("./data/users");
const products = require("./data/products");
const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // Loop to trigger pre-save hook for password hashing
    let createdUsers = [];
    for (const user of users) {
      const createdUser = await User.create(user);
      createdUsers.push(createdUser);
    }

    const adminUser = createdUsers[0]._id;

    const sampleProducts = products.map((product) => {
      return { ...product, user: adminUser };
    });

    await Product.insertMany(sampleProducts);

    // --- Create a sample order ---
    const createdProducts = await Product.find({});
    const orderItems = [
      {
        name: createdProducts[0].name,
        qty: 1,
        image: createdProducts[0].image,
        price: createdProducts[0].price,
        product: createdProducts[0]._id,
      },
    ];

    const order = new Order({
      user: adminUser,
      orderItems,
      shippingAddress: {
        address: "123 Main St",
        city: "Mumbai",
        postalCode: "400001",
        country: "India",
      },
      paymentMethod: "PayPal",
      paymentResult: {
        id: "payment_id_123",
        status: "COMPLETED",
        update_time: Date.now(),
        email_address: "admin@example.com",
      },
      taxPrice: 0,
      shippingPrice: 0,
      totalPrice: createdProducts[0].price,
      isPaid: true,
      paidAt: Date.now(),
      isDelivered: false,
    });

    await order.save();
    // ----------------------------------

    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Data Destroyed!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
