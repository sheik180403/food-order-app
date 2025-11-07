const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// 🧁 Ordered Item Subdocument
const orderedItemSchema = new Schema({
  size: { type: String, required: true },
  flavor: { type: String, required: true },
  preference: { type: String, required: true },
  decoration: { type: String, required: true },
  customizeImg: {
    imageUrl: { type: String },
    publicId: { type: String }, // used to delete or update on Cloudinary
  },
  message: { type: String },
  totalPrice: { type: Number, required: true },
});

const addressSchema = new Schema({
  house: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  zipcode: { type: String, required: true },
  country: { type: String },
});

// 🧾 Main Order Schema
const orderSchema = new Schema(
  {
    orderId: {
      type: String,
      required: true,
    },
    // 🔗 Relationship with Customer (1-to-many)

    //  Items (since only one product per order)
    item: orderedItemSchema,

    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      deliveryAt: { type: Date, required: true },
      deliveryTime: { type: String, required: true },
    },

    shippingAddress: addressSchema,
    // 💰 Pricing

    // 💳 Linked Payment (1-to-1)
    paymentId: {
      type: Schema.Types.ObjectId,
      ref: "Payment",
    },

    // 🚚 Order Status
    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "preparing",
        "out-for-delivery",
        "delivered",
        "cancelled",
      ],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
