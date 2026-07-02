const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product"); // Adjust path as needed

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const products = await Product.find({});
    console.log("--- PRODUCTS ---");
    products.forEach((p) => {
      console.log(`Title: ${p.title} | ID: ${p._id}`);
    });
    console.log("----------------");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB();
