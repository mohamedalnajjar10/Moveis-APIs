const asyncHandler = require("express-async-handler");
const Review = require("../Models/review");

const ApiError = require("../utils/apiError");

// @desc Create new Review on movie
// @route POST /movies/:movieId/reviews
// @access Public
exports.createReview = asyncHandler(async (req, res, next) => {
  if (req.params.movieId) req.body.movieId = req.params.movieId;

  const review = await Review.create(req.body);
  res.status(200).json({ status: "Success", data: review });
});

// @desc Get all reviews for specific movie
// @route GET /reviews
// @access Public
exports.getAllReviews = asyncHandler(async (req, res, next) => {
  const { movieId } = req.params;
  const reviews = await Review.findAll({ where: { movieId } });
  res
    .status(200)
    .json({ status: "Success", results: reviews.length, data: reviews });
});

// @desc Update review by ID
// @route PUT /reviews/:id
// @access Public or admin
exports.updateReview = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const review = await Review.findByPk(id);
  if (!review) return next(new ApiError("Review not found", 404));

  await review.update(req.body);
  res.status(200).json({ status: "Success", data: review });
});

// @desc Delete review by ID
// @route DELETE /reviews/:id
// @access Admin
exports.deleteReview = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const review = await Review.findByPk(id);
  if (!review) return next(new ApiError("Review not found", 404));

  await review.destroy();
  res
    .status(204)
    .json({ status: "Success", message: "Review deleted successfully" });
});
