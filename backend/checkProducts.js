const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const checkProducts = async () => {
  try {
    const  products = await Product.find({});
    console.log("\n--- PRODUCTS IN DB ---");
    products.forEach((p) => {
      console.log(`Name: ${p.name}, Slug: ${p.slug}, ID: ${p._id}`);
    });
    console.log("----------------------\n");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

checkProducts();
