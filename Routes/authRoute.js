const express = require("express");

const {
  signUp,
  logIn,
  forgotPassword,
  verifyPasswordResetCode,
} = require("../Controllers/authController");
const { signupValidator } = require("../utils/Validators/authValidator");

const router = express.Router();

router.post("/signup", signupValidator, signUp);
router.post("/login", logIn);
router.post("/forgotPassword", forgotPassword);
router.post("/verifyCode", verifyPasswordResetCode);

module.exports = router;
