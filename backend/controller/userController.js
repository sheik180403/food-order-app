const User = require("../models/user");
const Otp = require("../models/otp");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");

exports.signIn = async (req, res, next) => {
  // console.log(req.body.email);
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    // console.log(user);

    if (!user) {
      const err = new Error("User not found");
      err.statusCode = 404;
      throw err;
    }

    const isEqual = await bcrypt.compare(password, user.password);

    if (!isEqual) {
      const err = new Error("Password is incorrect");
      err.statusCode = 401;
      throw err;
    }

    await Otp.deleteOne({ email });

    // genarate otp
    const generateOtp = () => {
      return Math.floor(100000 + Math.random() * 900000); // Generates a 6-digit OTP
    };

    const currentOtp = generateOtp();

    const otp = new Otp({
      userId: user._id,
      email,
      otp: currentOtp,
      expiresAt: new Date(Date.now() + 60 * 5 * 1000),
    });

    const savedOtp = await otp.save();

    res.status(201).json({
      message: "success",
      userId: user._id,
      email,
    });
  } catch (err) {
    if (!err.statusCode) {
      err.statusCode = 500;
    }

    next(err);
  }
};

exports.mailVerfication = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    // handling validation
    if (!errors.isEmpty()) {
      const err = new Error("validation failed");
      err.statusCode = 422;
      err.msg = errors.array().map((error) => ({
        value: error.value,
        msg: error.msg,
        path: error.path,
      }));
      throw err;
    }

    const { userId, otp } = req.body;

    const otpDoc = await Otp.findOne({ userId });

    if (!otpDoc) {
      const err = new Error("The OTP has expired");
      err.statuCode = 422;
      throw err;
    }

    // console.log(otpDoc);

    // handle if the entered otp is correct
    if (String(otpDoc.otp) == String(otp)) {
      const token = jwt.sign(
        {
          user_id: otpDoc.userId,
          // role: otpDoc.role,
        },
        process.env.JWT_SECRETE_KEY,
        { expiresIn: "5d" }
      );

      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 30);

      res.cookie("auth", token, {
        httpOnly: true,
        secure: false,
        expires: expiresAt,
        sameSite: "Lax",
      });

      res.status(201).json({
        message: "success",
        userId: otpDoc._id,
      });
    }

    // handle the otp invalid
    else {
      const err = new Error("OTP is incorrect");
      err.statusCode = 400;
      throw err;
    }
  } catch (error) {
    if (!error.statusCode) {
      error.statuscode = 500;
    }
    next(error);
  }
};

exports.getExpired = async (req, res, next) => {
  try {
    const email = req.body.email || null;
    const userId = req.body.userId;

    const otpDoc = await Otp.findOne({ $or: [{ email }, { userId }] });
    if (!otpDoc) {
      const err = new Error("Not found");
      err.statuCode = 404;
      throw err;
    }

    const remainingTimeMs = new Date(otpDoc.expiresAt) - new Date(); // Ensure both are Date objects
    const remainingSeconds = Math.floor(remainingTimeMs / 1000); // Convert ms to seconds
    const remainingMinutes = Math.floor(remainingSeconds / 60);

    res.status(200).json({
      message: "Expiry time fetched successfully",
      email: otpDoc.email,
      expiresInSeconds: remainingSeconds,
      expiresInMinutes: remainingMinutes,
    });
  } catch (error) {
    if (!error.statuCode) {
      error.statuCode = 500;
    }
    next(error);
  }
};

exports.checkAuth = (req, res, next) => {
  const auth = req.cookies.auth;
  // console.warn(auth);

  try {
    if (!auth) {
      const err = new Error("auth not Found");
      err.statusCode = 401;
      throw err;
    }

    res.status(200).json({
      message: "Authorized user",
    });
  } catch (err) {
    if (!err.statusCode) {
      err.statuCode = 500;
    }
    next(err);
  }
};
