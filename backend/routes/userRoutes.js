const express = require("express");
const { body } = require("express-validator");
const router = express.Router();

const userController = require("../controller/userController");

router.post("/login", userController.signIn);

router.post(
  "/verification",
  body("email")
    .isEmail()
    .withMessage("please enter a valid email")
    .normalizeEmail(),
  body("otp")
    .trim()
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be exactly 6 digits")
    .isNumeric()
    .withMessage("OTP must contain only numbers"),
  userController.mailVerfication
);

module.exports = router;
