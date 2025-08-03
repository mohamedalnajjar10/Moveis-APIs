const { check } = require("express-validator");
const validatorMiddleware = require("../../Middlewares/validatorMiddleware");
const Movie = require("../../Models/movies");
const { default: slugify } = require("slugify");

exports.createMovieValidator = [
  check("title")
    .notEmpty()
    .withMessage("Movie title is required")
    .isLength({ min: 3 })
    .withMessage("Too short name")
    .custom((val, { req }) => {
      req.body.slug = slugify(val, { lower: true });
      return true;
    })
    .custom((val) =>
      Movie.findOne({ where: { title: val } }).then((movie) => {
        if (movie) {
          return Promise.reject(new Error(`Movie already exist`));
        }
      })
    ),
  check("type")
    .notEmpty()
    .withMessage("Type is required")
    .isIn(["Action", "Comedy", "Horror", "Drama", "Romance"])
    .withMessage("Type must be one of: Action, Comedy, Horror, Drama, Romance"),
  check("language").notEmpty().withMessage("Language is required"),
  check("releaseYear")
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Release year must be a valid year"),
  check("ratingAvg")
    .optional()
    .isFloat({ min: 0, max: 10 })
    .withMessage("Rating average must be between 0 and 10"),
  check("ratingCount")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Rating count cannot be negative"),

  validatorMiddleware,
];
