// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const Product = require("./models/Product");
// const User = require("./models/User");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const addVs987 = async () => {
//   try {
//     // Need a user to associate
//     const adminUser = await User.findOne({});

//     if (!adminUser) {
//       console.log("No user found! Cannot create product.");
//       process.exit(1);
//     }

//     const userId = adminUser ? adminUser._id : null;

//     const newProduct = {
//       user: userId,
//       name: "VS 987",
//       slug: "vs-987",
//       image: "/Products/Vs-987/1.jpg",
//       description: "VS 987 Massage Chair with 4D Technology and Voice Control",
//       brand: "Spine Jadex",
//       category: "Massage Chair",
//       price: 165000,
//       mrpr: 225000,
//       savings: 60000,
//       countInStock: 50,
//       rating: 5,
//       numReviews: 0,
//       images: [
//         "/Products/Vs-987/1.jpg",
//         "/Products/Vs-987/2.jpg",
//         "/Products/Vs-987/3.jpg",
//         "/Products/Vs-987/4.jpg",
//         "/Products/Vs-987/5.jpg",
//         "/Products/Vs-987/6.jpg",
//       ],
//     };

//     // Check if exists first
//     const exists = await Product.findOne({ slug: "vs-987" });
//     if (exists) {
//       console.log(`VS 987 already exists with ID: ${exists._id}`);
//     } else {
//       const createdProduct = await Product.create(newProduct);
//       console.log(`VS 987 Created! ID: ${createdProduct._id}`);
//     }

//     process.exit();
//   } catch (error) {
//     console.error(error);
//     process.exit(1);
//   }
// };

// addVs987();
