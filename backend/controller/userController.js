const User = require("../models/user");
const Otp = require("../models/otp");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");
const { sendEmail } = require("../config/mailer");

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

    const subject = `[CakeBuilder] Admin Login OTP Verification Required`;
    const html = `
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f7f2ed;">

    <!-- Main Container -->
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f7f2ed;">
        <tr>
            <td align="center">

                <!-- Email Content -->
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="
                    background-color: #ffffff;
                    margin: 20px auto;
                    border-radius: 12px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.12);
                ">

                    <!-- Header -->
                    <tr>
                        <td style="
                            background: linear-gradient(135deg, #d68024 0%, #b5926d 100%);
                            padding: 35px 20px;
                            text-align: center;
                            border-radius: 12px 12px 0 0;
                            font-family: 'Trebuchet MS', sans-serif;
                        ">
                            <h1 style="color: #fff; margin: 0; font-size: 30px; letter-spacing: 1px;">
                                CakeBuilder
                            </h1>
                            <p style="color: #fff; margin: 10px 0 0; font-size: 18px;">
                                Your OTP Code
                            </p>
                        </td>
                    </tr>

                    <!-- OTP Message -->
                    <tr>
                        <td style="padding: 30px 40px 20px;">
                            <h2 style="color: #5C3A1B; margin: 0 0 10px; font-size: 22px;">
                                Verify Your Email
                            </h2>
                            <p style="color: #6B4B2A; margin: 0; line-height: 1.6; font-size: 16px;">
                                Use the OTP code below to complete your verification process.
                                This code is valid for <strong>5 minutes</strong>.
                            </p>
                        </td>
                    </tr>

                    <!-- OTP Box -->
                    <tr>
                        <td style="padding: 0 40px 20px;">
                            <div style="
                                background-color: #fdf0e0;
                                border-left: 5px solid #A65C00;
                                padding: 20px;
                                border-radius: 5px;
                                text-align: center;
                            ">
                                <p style="margin: 0; color: #6B4B2A; font-size: 14px;">
                                    Your OTP Code:
                                </p>
                                <p style="
                                    margin: 10px 0 0;
                                    color: #5C3A1B;
                                    font-size: 28px;
                                    font-weight: bold;
                                    letter-spacing: 5px;
                                ">
                                    ${otp.otp}
                                </p>
                            </div>
                        </td>
                    </tr>

                    <!-- Security Message -->
                    <tr>
                        <td style="padding: 20px 40px 10px;">
                            <p style="color: #6B4B2A; margin: 0; line-height: 1.6; font-size: 14px;">
                                If you did not request this OTP, please ignore this email or contact our support team immediately.
                            </p>
                        </td>
                    </tr>

                    <!-- Contact Section -->
                    <tr>
                        <td style="padding: 20px 40px 30px;">
                            <h3 style="color: #5C3A1B; margin: 0 0 15px; font-size: 18px;">Need Help?</h3>

                            <div style="
                                background-color: #fdf0e0;
                                border: 1px solid #A65C00;
                                padding: 15px;
                                border-radius: 5px;
                                text-align: center;
                            ">
                                <p style="margin: 0; color: #5C3A1B; font-size: 16px; font-weight: bold;">
                                    Call Us: 
                                    <a href="tel:${process.env.CONTACT_NUMBER}" style="color: #A65C00; text-decoration: none;">
                                        ${process.env.CONTACT_NUMBER}
                                    </a>
                                </p>
                                <p style="margin: 5px 0 0; color: #6B4B2A; font-size: 14px;">
                                    Monday - Friday: 9AM - 6PM | Saturday: 10AM - 4PM
                                </p>
                            </div>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="
                            background-color: #f7f0e6;
                            padding: 20px 40px;
                            text-align: center;
                            border-radius: 0 0 12px 12px;
                        ">
                            <p style="color: #A1846F; margin: 0; font-size: 14px;">
                                &copy; 2023 CakeBuilder. All rights reserved.
                            </p>
                            <p style="color: #A1846F; margin: 5px 0 0; font-size: 12px;">
                                123 Sweet Street, Confectionery City, CC 12345
                            </p>
                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
`;

    await sendEmail(email, subject, html);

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
        secure: true,       // required for SAME SITE NONE
        sameSite: "none",   // cookie will work across frontend + backend
        expires: expiresAt,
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
