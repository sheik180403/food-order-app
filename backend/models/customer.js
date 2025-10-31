const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const addressSchema = new Schema({
  house: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  zipcode: { type: String, required: true },
  country: { type: String, required: true },
});

const customerSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },

    shippingAddress: addressSchema,

    // ✅ one-to-many relationship
    orders: [{ type: Schema.Types.ObjectId, ref: "Order" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customer", customerSchema);
