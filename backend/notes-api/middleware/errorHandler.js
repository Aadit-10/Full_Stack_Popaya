const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${req.method} ${req.url} - ${err.message}`);
  if (err.stack) {
    console.error(err.stack);
  }

  const statusCode = err.statusCode || 500;
  const errorMessage = err.message || "An unexpected error occurred on the server";

  res.status(statusCode).json({
    success: false,
    error: errorMessage
  });
};

module.exports = errorHandler;
