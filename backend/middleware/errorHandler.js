module.exports = (error, req, res, next) => {
  const statusCode = error.statusCode || 500;
  const message = error.message || "Something wents Wrong";

  res.status(statusCode).json({
    message,
    data: error.data,
  });
};
