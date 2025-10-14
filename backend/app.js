const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const errorhandler = require("./middleware/errorHandler");
const corsMiddleWare = require("./middleware/cors");
const cookieParser = require("cookie-parser");

const app = express();

const userRoutes = require("./routes/userRoutes");

// cors handle
app.use(corsMiddleWare);

dotenv.config();

app.use(express.json());

app.use(cookieParser());

// routes
app.use("/api/auth", userRoutes);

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
