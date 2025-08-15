const express = require("express");
const router = express.Router();
const { registerUser, loginUser,forgotPassword, resetPassword  } = require('../controllers/authController');

// Test Route
router.get("/", (req, res) => {
  res.send("Auth Route Working");
});

// ✅ Register Route using controller
router.post("/register", registerUser);
// Login Route
router.post('/login', loginUser);
// New Route for Forgot Password
router.post('/forgot-password', forgotPassword);

// Reset Password Route (will implement in Step 4)
router.post('/reset-password/:token', resetPassword);

module.exports = router;
