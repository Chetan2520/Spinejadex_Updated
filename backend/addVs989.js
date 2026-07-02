// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const Product = require("./models/Product");
// const User = require("./models/User");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const addVs989 = async () => {
//   try {
//     const adminUser = await User.findOne({});

//     if (!adminUser) {
//       console.log("No user found! Cannot create product.");
//       process.exit(1);
//     }

//     const userId = adminUser._id;

//     const newProduct = {
//       user: userId,
//       name: "VS 989",
//       slug: "vs-989",
//       image: "/Products/Vs-989/main.jpg",
//       description: "VS 989 Massage Chair",
//       brand: "Spine Jadex",
//       category: "Massage Chair",
//       price: 165000,
//       mrpr: 225000,
//       savings: 60000,
//       countInStock: 50,
//       rating: 5,
//       numReviews: 0,
//       images: [
//         "/Products/Vs-989/main.jpg",
//         "/Products/Vs-989/2.jpg",
//         "/Products/Vs-989/3.jpg",
//         "/Products/Vs-989/4.jpg",
//         "/Products/Vs-989/5.gif",
//         "/Products/Vs-989/6.gif",
//       ],
//     };

//     // Check if exists first
//     const exists = await Product.findOne({ slug: "vs-989" });
//     if (exists) {
//       console.log(`VS 989 already exists with ID: ${exists._id}`);
//     } else {
//       const createdProduct = await Product.create(newProduct);
//       console.log(`VS 989 Created! ID: ${createdProduct._id}`);
//     }

//     process.exit();
//   } catch (error) {
//     console.error(error);
//     process.exit(1);
//   }
// };

// addVs989();
