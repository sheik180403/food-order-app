const { body } = require("express-validator");

const parseJsonFields = (fields) => (req, res, next) => {
  try {
    fields.forEach((field) => {
      if (req.body[field] && typeof req.body[field] === "string") {
        req.body[field] = JSON.parse(req.body[field]);
      }
    });
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Invalid JSON in request",
      error: err.message,
    });
  }
};
exports.createOrderValidation = [
  // Parse nested JSONs
  // parseJsonField("item"),
  // parseJsonField("customer"),
  // parseJsonField("shippingAddress"),
  parseJsonFields(["item", "customer", "shippingAddress"]),

  // ✅ Validate `item` nested fields
  body("item.size").notEmpty().withMessage("Invalid size"),
  body("item.flavor").notEmpty().withMessage("Flavor is required"),
  body("item.preference").notEmpty().withMessage("Preference is required"),
  body("item.totalPrice")
    .isNumeric()
    .withMessage("Total price must be a number"),

  // ✅ Validate `customer` nested fields
  body("customer.name").notEmpty().withMessage("Customer name is required"),
  body("customer.email").isEmail().withMessage("Valid email required"),
  body("customer.phone")
    .matches(/^\d{10}$/)
    .withMessage("Phone must be 10 digits"),
  body("customer.deliveryAt")
    .notEmpty()
    .withMessage("Delivery date is required"),
  body("customer.deliveryTime")
    .notEmpty()
    .withMessage("Delivery time is required"),

  // ✅ Validate `shippingAddress` nested fields
  body("shippingAddress.house").notEmpty().withMessage("House is required"),
  body("shippingAddress.street").notEmpty().withMessage("Street is required"),
  body("shippingAddress.city").notEmpty().withMessage("City is required"),
  body("shippingAddress.zipcode").notEmpty().withMessage("Zipcode is required"),
];
