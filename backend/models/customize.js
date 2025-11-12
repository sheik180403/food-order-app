const mongoose = require("mongoose");
const { Schema } = mongoose;

// 🧁 Sizes
const sizeSchema = new Schema(
  {
    size: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    img: {
      imageUrl: { type: String, required: true },
      publicId: { type: String, required: true }, // used to delete or update on Cloudinary
    },
  },
  { _id: false }
);

// 🍫 Flavors
const flavorSchema = new Schema(
  {
    flavor: { type: String, required: true },
    price: { type: Number, default: 0 },
    description: { type: String, requird: true },
    img: {
      imageUrl: { type: String, required: true },
      publicId: { type: String, required: true }, // used to delete or update on Cloudinary
    },
  },
  { _id: false }
);

// 🍰 Preferences (like eggless / extra cream)
const preferenceSchema = new Schema(
  {
    preference: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, default: 0 },
    img: {
      imageUrl: { type: String, required: true },
      publicId: { type: String, required: true },
    },
  },
  { _id: false }
);

// 🎨 Decorations
const decorationSchema = new Schema(
  {
    decoration: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, default: 0 },
    img: {
      imageUrl: { type: String, required: true },
      publicId: { type: String, required: true }, // used to delete or update on Cloudinary
    },
  },
  { _id: false }
);

// 🎂 Main Customize Schema
const CustomizeSchema = new Schema(
  {
    sizes: { type: [sizeSchema], required: true },
    flavors: { type: [flavorSchema], requird: true },
    preferences: { type: [preferenceSchema], required: true },
    decorations: { type: [decorationSchema], required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customize", CustomizeSchema);
