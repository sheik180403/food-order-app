const { body } = require("express-validator");

exports.createOrderValidation = [
  // 🧾 item (object)
  body("item").notEmpty().withMessage("Item is required"),

  body("item.productId").notEmpty().withMessage("productId is required"),
  body("item.name").notEmpty().withMessage("Item name is required"),
  body("item.quantity")
    .notEmpty()
    .withMessage("quantity is required")
    .isNumeric()
    .withMessage("quantity must be a number"),
  body("item.variant.size")
    .isString()
    .withMessage("variant.size must be a string"),
  body("item.variant.price")
    .isNumeric()
    .withMessage("variant.price must be a number"),

  // 🧍‍♀️ customer (object)
  body("customer").notEmpty().withMessage("Customer info is required"),
  body("customer.name").notEmpty().withMessage("Customer name is required"),
  body("customer.email").notEmpty().withMessage("Customer email is required"),
  body("customer.phone").notEmpty().withMessage("Customer phone is required"),

  body("customer.shippingAddress")
    .notEmpty()
    .withMessage("Shipping address is required"),
  body("customer.shippingAddress.house")
    .notEmpty()
    .withMessage("House is required"),
  body("customer.shippingAddress.street")
    .notEmpty()
    .withMessage("Street is required"),
  body("customer.shippingAddress.city")
    .notEmpty()
    .withMessage("City is required"),
  body("customer.shippingAddress.zipcode")
    .notEmpty()
    .withMessage("Zipcode is required"),
  body("customer.shippingAddress.country")
    .notEmpty()
    .withMessage("Country is required"),

  // 📝 Optional
  body("notes").optional().isString().withMessage("Notes must be a string"),
];
