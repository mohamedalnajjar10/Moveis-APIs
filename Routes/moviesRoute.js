const express = require("express");
const AuthController = require("../Controllers/authController");

const reviewRoute = require("./reviewRoute");
const {
  createMovie,
  updateMovie,
  getOne,
  getAll,
  deleteMovie,
  // TMDB API endpoints
  getPopularMovies,
  getTopRatedMovies,
  getTMDBMovieById,
  searchTMDBMovies,
  getMoviesByGenre,
  getUpcomingMovies,
  getGenres,
  getMovieRecommendations,
} = require("../Controllers/moviesController");
const { createMovieValidator } = require("../utils/Validators/movieValidator");

const router = express.Router({ mergeParams: true });
router.use("/:movieId/reviews", reviewRoute);

// Database routes (existing)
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

// TMDB API routes
router.route("/tmdb/popular").get(getPopularMovies);
router.route("/tmdb/top-rated").get(getTopRatedMovies);
router.route("/tmdb/upcoming").get(getUpcomingMovies);
router.route("/tmdb/genres").get(getGenres);
router.route("/tmdb/search").get(searchTMDBMovies);
router.route("/tmdb/genre/:genreId").get(getMoviesByGenre);
router.route("/tmdb/:id").get(getTMDBMovieById);
router.route("/tmdb/:id/recommendations").get(getMovieRecommendations);

module.exports = router;
