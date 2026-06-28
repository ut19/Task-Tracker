/**
 * Custom error handler middleware.
 * Formats errors into a unified JSON format: { success: false, message: "..." }
 * Also prevents server from crashing on unexpected inputs.
 */
const errorHandler = (err, req, res, next) => {
  // Log the error to console for server debugging
  console.error('Error Details:', err);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Server Error';

  // Handle Mongoose Bad ObjectID (CastError)
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found: invalid ID format';
  }

  // Handle Mongoose Validation Error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    // Map individual field validation messages
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
  }

  // Handle Syntax Error (e.g., malformed JSON body)
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON request body payload';
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Add stack trace only in development
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

module.exports = {
  errorHandler,
};
