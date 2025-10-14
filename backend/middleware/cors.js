const cors = require("cors");

const corsMiddleWare = cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
});
module.exports = corsMiddleWare;
