const asyncHandler = require("express-async-handler");
const User = require("../Models/users");

const ApiError = require("../utils/apiError");
const bcrypt = require("bcryptjs");
const createToken = require("../utils/createTokem");

// @desc Create new -Admin-
// @route POST /users
// @access Private admin
exports.createUser = asyncHandler(async (req, res, next) => {
  const user = await User.create(req.body);
  res.status(200).json({ status: "Success", data: user });
});

// @desc Get One -Admins- data By Id
// @route GET /users/:id
// @access Private admin
exports.getOne = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return next(new ApiError("User not found"));
  }
  res.status(200).json({ status: "Success", data: user });
});

// @desc Get All -Admins- data
// @route GET /users
// @access Private admin
exports.getAll = asyncHandler(async (req, res, next) => {
  const user = await User.findAll();

  res.status(200).json({ status: "Success", result: user.length, data: user });
});

// @desc Update -Admin- data except password
// @route PUT /users/:id
// @access Private admin
exports.updateUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return next(new ApiError("User not found!", 404));
  }

  await user.update({
    name: req.body.name,
    email: req.body.email,
    Gender: req.body.Gender,
    role: req.body.role,
  });

  res.status(200).json({ status: "Success", data: user });
});

// @desc Delete -Admin- data
// @route DELETE /users/:id
// @access Private admin
exports.deleteUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return next(new ApiError("User not found!", 404));
  }
  await user.destroy();

  res.status(200).json({ status: "Success" });
});

exports.changeUserPassword = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return next(new ApiError(`User not found`, 404));
  }
  await user.update({
    password: req.body.password,
    passwordChangedAt: Date.now(),
  });

  res.status(200).json({
    status: "Success",
    message: "Password changed successfully",
    data: user,
  });
});

// @desc get logged user data
// @route GET /getMe
// @access Private
exports.getMyData = asyncHandler(async (req, res, next) => {
  const { id } = req.user;
  const user = await User.findByPk(id);
  if (!user) {
    return next(new ApiError("User not found", 404));
  }

  res.status(200).json({ status: "Success", data: user });
});

// @desc Update logged user data
// @route PUT /updateMe
// @access Private
exports.updateMyData = asyncHandler(async (req, res, next) => {
  const { id } = req.user;
  const updatedUser = await User.findByPk(id);

  await updatedUser.update({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    slug: req.body.slug,
    email: req.body.email,
    Gender: req.body.Gender,
  });

  res.status(200).json({ data: updatedUser });
});

// @desc Update logged user password
// @route PUT /changeMyPass
// @access Private
exports.changeMyPassword = asyncHandler(async (req, res, next) => {
  const { id } = req.user;
  const user = await User.findByPk(id);

  user.password = req.body.password;
  user.passwordChangedAt = new Date();

  await user.save();

  const token = createToken(user.id);
  res.status(200).json({ status: "Success", data: user, token });
});

// @desc Forgot Password
// @route
