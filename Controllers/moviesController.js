const asyncHandler = require("express-async-handler");

const ApiError = require("../utils/apiError");
const Movies = require("../Models/movies");

// @desc Create new Movie
// @route POST /movies
// @access Private admin
exports.createMovie = asyncHandler(async (req, res, next) => {
  const movie = await Movies.create(req.body);
  res.status(200).json({ status: "Success", data: movie });
});

// @desc Get One movie data By Id
// @route GET /movies/:id
// @access Public
exports.getOne = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const movie = await Movies.findByPk(id);
  if (!movie) {
    return next(new ApiError("Movie not found"));
  }
  res.status(200).json({ status: "Success", data: movie });
});

// @desc Get All Movies data
// @route GET /movies
// @access Public
exports.getAll = asyncHandler(async (req, res, next) => {
  const movie = await Movies.findAll();

  res
    .status(200)
    .json({ status: "Success", result: movie.length, data: movie });
});

// @desc Update movies data
// @route PUT /movies/:id
// @access Private admin
exports.updateMovie = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const movie = await Movies.findByPk(id);
  if (!movie) {
    return next(new ApiError("Movie not found!", 404));
  }

  await movie.update(req.body);

  res.status(200).json({ status: "Success", data: movie });
});

// @desc Delete Movie data
// @route DELETE /movies/:id
// @access Private admin
exports.deleteMovie = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const movie = await Movies.findByPk(id);
  if (!movie) {
    return next(new ApiError("Movie not found!", 404));
  }
  await movie.destroy();

  res.status(200).json({ status: "Success" });
});
