const { check } = require("express-validator");
const validatorMiddleware = require("../../Middlewares/validatorMiddleware");
const User = require("../../Models/users");
const { default: slugify } = require("slugify");

exports.signupValidator = [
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

exports.loginValidator = [
  check("email").isEmail().withMessage("Invalid Email value"),
];
