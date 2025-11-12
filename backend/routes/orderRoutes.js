const express = require("express");
const router = express.Router();

const orderController = require("../controller/orderController");
const { createOrderValidation } = require("../validations/orderValidations");
const upload = require("../middleware/cloudinaryStorage");

router.get("/stats", orderController.getOrderStats);

router.post(
  "/addOrder",
  upload.single("item.customizeImg"),
  createOrderValidation,
  orderController.addOrder
);

router.get("/getOrder/:id", orderController.getOrder);

router.get("/getAllorders", orderController.getAllOrders);

router.get("/searchOrder", orderController.searchOrders);

router.patch("/updateOrder/:orderId", orderController.updateOrderStatus);
// router.post(
//   "/webhook/stripe",
//   express.raw({ type: "application/json" }), // raw body required by Stripe
//   orderController.stripeWebhook
// );

module.exports = router;
