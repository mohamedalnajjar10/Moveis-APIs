const { check } = require("express-validator");
const validatorMiddleware = require("../../Middlewares/validatorMiddleware");
const User = require("../../Models/users");
const { default: slugify } = require("slugify");
const bcrypt = require("bcryptjs");

exports.createUserValidator = [
  check("firstName")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Too short name")
    .custom((val, { req }) => {
      req.body.slug = slugify(val, { lower: true });
      return true;
    }),
  check("email")
    .isEmail()
    .withMessage("Invalid email value")
    .notEmpty()
    .withMessage("Email is required")
    .custom((val) =>
      User.findOne({ where: { email: val } }).then((user) => {
        if (user) {
          return Promise.reject(
            new Error("Email already used! use another one")
          );
        }
      })
    ),
  check("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password is too short"),
  check("Gender")
    .notEmpty()
    .withMessage("Gender required")
    .isIn(["Female", "Male"])
    .withMessage("Gender must be Male or Female"),
  check("role")
    .optional()
    .isIn(["admin", "user"])
    .withMessage("Role must be admin or user"),
  validatorMiddleware,
];

exports.getOneValidator = [
  check("id").isInt().withMessage("Invalid Id"),
  validatorMiddleware,
];

exports.updateUserValidator = [
  check("firstName")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Too short name")
    .custom((val, { req }) => {
      req.body.slug = slugify(val, { lower: true });
      return true;
    }),
  check("email")
    .isEmail()
    .withMessage("Invalid email value")
    .notEmpty()
    .withMessage("Email is required")
    .custom((val) =>
      User.findOne({ where: { email: val } }).then((user) => {
        if (user) {
          return Promise.reject(
            new Error("Email already used! use another one")
          );
        }
      })
    ),
  check("Gender")
    .notEmpty()
    .withMessage("Gender required")
    .isIn(["Female", "Male"])
    .withMessage("Gender must be Male or Female"),
  check("role")
    .optional()
    .isIn(["admin", "user"])
    .withMessage("Role must be admin or user"),
  validatorMiddleware,
];

exports.deleteOneValidator = [
  check("id").isInt().withMessage("Invalid Id"),
  validatorMiddleware,
];

exports.updateMeValidator = [
  check("firstName")
    .optional()
    .notEmpty()
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a valid string")
    .custom((val, { req }) => {
      req.body.slug = slugify(val, { lower: true });
      return true;
    }),
  check("email")
    .optional()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email address")
    .custom((val) =>
      User.findOne({ where: { email: val } }).then((user) => {
        if (user) {
          return Promise.reject(new Error("E-mail already used"));
        }
      })
    ),
  check("phone")
    .optional()
    .isMobilePhone("ar-EG", "ar-SA")
    .withMessage("Invalid phone number, only accept Egy and SA Phone numbers"),
  check("progileImg").optional(),
  check("role").optional(),

  validatorMiddleware,
];

exports.changeMyPasswordValidator = [
  check("currentPassword")
    .notEmpty()
    .withMessage("You must enter your current password"),
  check("passwordConfirm")
    .notEmpty()
    .withMessage("you must enter the password confirmation"),
  check("password")
    .notEmpty()
    .withMessage("you must enter the new password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters")
    .custom(async (val, { req }) => {
      // 1- verify current password
      const user = await User.findByPk(req.user.id);
      if (!user) {
        throw new Error("There is no user for this id");
      }
      const isCorrectPassword = await bcrypt.compare(
        req.body.currentPassword,
        user.password
      );
      if (!isCorrectPassword) {
        throw new Error("Incorrent Current password");
      }
      // 2- verify password confirm
      if (val !== req.body.passwordConfirm) {
        throw new Error("password Confirmation incorrect");
      }
      return true;
    }),
  validatorMiddleware,
];
