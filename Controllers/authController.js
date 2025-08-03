const User = require("../Models/users");
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const ApiError = require("../utils/apiError");
const createToken = require("../utils/createTokem");
const sendEmail = require("../utils/sendEmail");

// @desc Signup new user
// @route POST /auth/signup
// @access Public
exports.signUp = asyncHandler(async (req, res, next) => {
  const { firstName, lastName, email, password, Gender } = req.body;
  if (!firstName || !lastName || !email || !password || !Gender) {
    return next(new ApiError("All fields are required"));
  }

  const newUser = await User.create(req.body);

  const token = createToken(newUser.id);

  res.status(200).json({ status: "Success", data: newUser, token });
});
// @desc Login
// @route POST /auth/login
// @access Public
exports.logIn = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new ApiError("email and password required!"));
  }

  const user = await User.findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return next(new ApiError(`Incorrect email or password`, 400));
  }

  const token = createToken(user.id);

  res.status(200).json({ status: "Success", data: user, token });
});

// @desc Protect
exports.protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "You are not logged in!" });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

  const currentUser = await User.findByPk(decoded.id);
  if (!currentUser) {
    return res.status(401).json({ message: "User no longer exists" });
  }

  req.user = currentUser;
  next();
});

// @desc Permissions
exports.allowedTo = (...roles) =>
  asyncHandler(async (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError("You are not allowed to access this route", 403)
      );
    }
    next();
  });

// @desc Forgot Password
// @Route POST /auth/forgotPassword
// @access Public
exports.forgotPassword = asyncHandler(async (req, res, next) => {
  const user = await User.findOne({ where: { email: req.body.email } });
  if (!user) {
    return next(
      new ApiError(`There is no user for this email: ${req.body.email} `, 404)
    );
  }
  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  const hashedResetCode = crypto
    .createHash("sha256")
    .update(resetCode)
    .digest("hex");

  user.passwordResetCode = hashedResetCode;
  user.passwordResetExpires = Date.now() + 10 * 60 * 1000;
  user.passwordResetVerified = false;

  await user.save();

  try {
    await sendEmail({
      email: user.email,
      subject: "Your Password Reset Code (Valid for 10 Minutes) ",
      message: `Hello ${user.name},\n\n We received a request from you to reset the password on your E-shop Acount.
\n\nYour password reset code is: ${resetCode}\n\nThis code is valid for 10 minutes.\nIf you didn't request a password reset, please ignore this message.\n\nBest regards,\nE-shop Team`,
    });
  } catch (err) {
    user.passwordResetCode = undefined;
    user.passwordResetExpires = undefined;
    user.passwordResetVerified = undefined;

    await user.save();
    return next(new ApiError("There is an error in sending email", 500));
  }
  res
    .status(200)
    .json({ status: "Success", message: "Reset Code sent to your Email" });
});

// @desc Verify Password reset code
// @Route POST /api/v1/auth/verifyResetCode
// @access Public
exports.verifyPasswordResetCode = asyncHandler(async (req, res, next) => {
  const hashedResetCode = crypto
    .createHash("sha256")
    .update(req.body.resetCode)
    .digest("hex");

  const user = await User.findOne({
    where: {
      passwordResetCode: hashedResetCode,
      passwordResetExpires: { [Op.gt]: Date.now() },
    },
  });

  if (!user) {
    return next(new ApiError("Reset Code is invalid or expired", 404));
  }
  user.passwordResetVerified = true;
  await user.save();

  res
    .status(200)
    .json({ status: "Success", message: "Reset Code verified successfully" });
});

// @desc Reset Passwoed
// @Route PUT /auth/resetPassword
// @access Public
exports.resetPassword = asyncHandler(async (req, res, next) => {
  const user = await User.findOne({ where: { email: req.body.email } });
  if (!user) {
    return next(
      new ApiError(`There is no user with this email ${req.body.email}`, 404)
    );
  }
  if (!user.passwordResetVerified) {
    return next(new ApiError("Reset Code not verified"), 400);
  }

  user.password = req.body.newPassword;
  user.passwordResetCode = undefined;
  user.passwordResetExpires = undefined;
  user.passwordResetVerified = undefined;

  await user.save();

  const token = createToken(user.id);
  res.status(200).json({ token });
});
