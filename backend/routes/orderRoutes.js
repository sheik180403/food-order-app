const express = require("express");
const router = express.Router();

const orderController = require("../controller/orderController");

router.get("/stats", orderController.getOrderStats);

module.exports = router;
