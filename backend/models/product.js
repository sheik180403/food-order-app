const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// ⭐ Reviews subdocument
const reviewSchema = new Schema({
  userName: { type: String, required: true }, // public display name
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// ⭐ Cake size + stock
const variantSchema = new Schema({
  size: { type: String, required: true }, // "0.5kg", "1kg"
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
});

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, default: "Cake" },
    description: { type: String, required: true },
    flavor: { type: String, required: true },

    isEggless: { type: Boolean, default: false },

    // Variants = replaces size + stock fields
    variants: [variantSchema],

    stockStatus: {
      type: String,
      enum: ["in-stock", "out-of-stock", "pre-order"],
      default: "in-stock",
    },

    // 💰 Discounts
    discount: { type: Number, default: 0 }, // percentage

    // 🏷 Tags for SEO / filtering
    tags: [{ type: String }],

    // Images
    mainImage: {
      imageUrl: { type: String, required: true },
      publicId: { type: String, required: true },
    },
    galleryImages: [
      {
        imageUrl: { type: String, required: true },
        publicId: { type: String, required: true },
      },
    ],

    // 🎂 Personalization
    customizableMessage: {
      type: Boolean,
      default: false,
    },

    // 🚚 Delivery Details
    delivery: {
      sameDay: { type: Boolean, default: false },
      preparationTime: { type: String, default: "2-3 hours" }, // or 1 day
      deliveryCharge: { type: Number, default: 0 },
    },

    // ⭐ Reviews
    reviews: [reviewSchema],
    averageRating: { type: Number, default: 0 }, // auto calculated later
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
