const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const errorhandler = require("./middleware/errorHandler");
const corsMiddleWare = require("./middleware/cors");
const cookieParser = require("cookie-parser");

const app = express();

const userRoutes = require("./routes/userRoutes");
const customizeRoutes = require("./routes/customizeRoutes");
const orderRoutes = require("./routes/orderRoutes");
const { stripeWebhook } = require("./controller/orderController");

// cors handle
app.use(corsMiddleWare);

app.post(
  "/api/orders/webhook/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhook
);

app.use(express.json());

app.use(cookieParser());

// routes
app.use("/api/auth", userRoutes);
app.use("/api/customize", customizeRoutes);
app.use("/api/orders", orderRoutes);

// error handler middleware
app.use(errorhandler);

const PORT = process.env.PORT || 3000;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    app.listen(PORT, () => {
      console.log(`app running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

connectDB();
