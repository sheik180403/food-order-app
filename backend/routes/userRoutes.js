const express = require("express");
const { body } = require("express-validator");
const router = express.Router();

const userController = require("../controller/userController");

// @route POST auth/login
// @desc valid the admin
// @access public
router.post("/login", userController.signIn);

// @route POST auth/verification
// @desc verification with otp and return jwt token
// @access public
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

// @route GET auth/signin
// @desc get otp expiry time
// @access public
router.post("/getExpired", userController.getExpired);

// @route GET auth/auth-check
// @desc check the auth user or not
// @access public
router.get("/check-auth", userController.checkAuth);

module.exports = router;
