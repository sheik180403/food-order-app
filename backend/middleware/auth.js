const jwt = require("jsonwebtoken");

exports.adminAuth = (req, res, next) => {
  const token = req.cookies.auth;

  // console.log(req.cookies.auth);

  if (!token) {
    const error = new Error("Admin Not Authenticated");
    error.statusCode = 401;
    return next(error);
  }
  let decodeTkn;

  try {
    decodeTkn = jwt.verify(token, process.env.JWT_SECRETE_KEY);

    // if (!decodeTkn || decodeTkn.userId) {
    //   const err = new Error("Admin Not Authenticated");
    //   err.statusCode = 401;
    //   return next(err);
    // }
    return next();
  } catch (err) {
    if (!err.statusCode) {
      err.statusCode = 500;
      return next(err);
    }
  }
};
