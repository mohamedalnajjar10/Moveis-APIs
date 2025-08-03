const express = require("express");
const AuthController = require("../Controllers/authController");

const reviewRoute = require("./reviewRoute");
const {
  createMovie,
  updateMovie,
  getOne,
  getAll,
  deleteMovie,
} = require("../Controllers/moviesController");
const { createMovieValidator } = require("../utils/Validators/movieValidator");

const router = express.Router({ mergeParams: true });
router.use("/:movieId/reviews", reviewRoute);

router
  .route("/")
  .post(
    AuthController.protect,
    AuthController.allowedTo("admin"),
    createMovieValidator,
    createMovie
  )
  .get(getAll);

router.route("/:id").get(getOne).put(updateMovie).delete(deleteMovie);

module.exports = router;
