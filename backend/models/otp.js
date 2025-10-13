const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const otpSchema = new Schema(
  {
    userId: {
      type: String,
    },
    email: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
    },
    otp: {
      type: Number,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      // index: { expires: 0 },
    },
  },
  { timestamps: true }
);

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("Otp", otpSchema);
