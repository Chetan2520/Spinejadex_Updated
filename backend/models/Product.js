const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    mrpr: {
      type: Number,
      required: true,
      default: 0,
    },
    savings: {
      type: Number,
      required: true,
      default: 0,
    },
    countInStock: {
      type: Number,
      required: true,
      default: 0,
    },
    images: [
      {
        type: String,
      },
    ],
    // Additional fields for dynamic sections if needed later
    heroVideoUrl: { type: String },
    sectionOne: {
      heading: String,
      subHeading: String,
      description: String,
      image: String,
    },
    sectionTwo: {
      heading: String,
      subHeading: String,
      description: String,
      image: String,
    },
    sectionThree: {
      heading: String,
      subHeading: String,
      description: String,
      image: String,
    },
    colors: [
      {
        name: String,
        img: String,
      },
    ],
    videos: [
      {
        title: String,
        thumbnail: String,
        videoUrl: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
