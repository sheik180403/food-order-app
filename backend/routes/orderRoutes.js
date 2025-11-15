const express = require("express");
const router = express.Router();

const orderController = require("../controller/orderController");
const { createOrderValidation } = require("../validations/orderValidations");
const upload = require("../middleware/cloudinaryStorage");
const { adminAuth } = require("../middleware/auth");

router.get("/stats", adminAuth, orderController.getOrderStats);

router.post(
  "/addOrder",
  upload.single("item.customizeImg"),
  createOrderValidation,
  orderController.addOrder
);

router.get("/trackOrder/:id", orderController.trackOrder);

router.get("/getOrder/:id", adminAuth, orderController.getOrder);

router.get("/getAllorders", adminAuth, orderController.getAllOrders);

router.get("/searchOrder", adminAuth, orderController.searchOrders);

router.patch(
  "/updateOrder/:orderId",
  adminAuth,
  orderController.updateOrderStatus
);
// router.post(
//   "/webhook/stripe",
//   express.raw({ type: "application/json" }), // raw body required by Stripe
//   orderController.stripeWebhook
// );

module.exports = router;
