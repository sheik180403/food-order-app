const express = require("express");
const router = express.Router();

const orderController = require("../controller/orderController");
const { createOrderValidation } = require("../validations/orderValidations");

router.get("/stats", orderController.getOrderStats);

router.post("/addOrder", createOrderValidation, orderController.addOrder);

router.get("/getOrder/:id", orderController.getOrder);

router.get("/getAllorders", orderController.getAllOrders);

router.get("/searchOrder", orderController.searchOrders);

module.exports = router;
