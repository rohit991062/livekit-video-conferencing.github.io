// backend/middleware/security.js
const rateLimit = require("express-rate-limit");

exports.limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20,             // limit each IP to 20 requests per minute
  standardHeaders: true,
  legacyHeaders: false,
});

exports.requireAdmin = (req, res, next) => {
  // requires Firebase decoded token on req.user
  if (!req.user || !req.user.admin) {
    return res.status(403).json({ error: "Admin only" });
  }
  next();
};
