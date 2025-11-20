const cors = require("cors");

const origins = process.env.CORSURL || ""; // fallback
const allowedOrigins = origins.split(",").filter(Boolean);

const corsMiddleware = cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
});

module.exports = corsMiddleware;
