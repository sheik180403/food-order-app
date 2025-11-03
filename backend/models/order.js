const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// 🧁 Ordered Item Subdocument
const orderedItemSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  name: { type: String, required: true },
  flavor: { type: String },
  variant: {
    size: { type: String },
    price: { type: Number },
  },
  quantity: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  mainImage: { type: String },
});

// 🧾 Main Order Schema
const orderSchema = new Schema(
  {
    orderId: {
      type: String,
      required: true,
    },
    // 🔗 Relationship with Customer (1-to-many)
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    //  Items (since only one product per order)
    item: orderedItemSchema,

    // 💰 Pricing
    totalAmount: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    finalAmount: { type: Number, required: true }, // after discount + delivery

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

    // 📝 Optional Notes
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
