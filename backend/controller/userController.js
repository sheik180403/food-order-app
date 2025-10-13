const Otp = require("../models/otp");
const User = require("../models/user");

exports.signIn = async (req, res, next) => {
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

    // const token = jwt.sign(
    //   {
    //     userId: user._id,
    //     email: user.email,
    //     role: user.role,
    //   },
    //   "tristatetempkey",
    //   { expiresIn: "5d" }
    // );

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
