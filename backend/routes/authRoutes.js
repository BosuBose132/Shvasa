const express = require("express");
const {
  getCurrentUser,
  login,
  logout,
  register,
  updateCurrentUser
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { authLimiter, sensitiveWriteLimiter } = require("../middleware/rateLimitMiddleware");
const { loginValidator, registerValidator, updateProfileValidator } = require("../utils/validators");

const router = express.Router();

router.post("/register", authLimiter, registerValidator, register);
router.post("/login", authLimiter, loginValidator, login);
router.post("/logout", protect, logout);
router.get("/me", protect, getCurrentUser);
router.put("/me", protect, sensitiveWriteLimiter, updateProfileValidator, updateCurrentUser);

module.exports = router;

