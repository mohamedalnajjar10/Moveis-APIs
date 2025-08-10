const asyncHandler = require("express-async-handler");
const tmdbService = require("../utils/tmdbService");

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

// ========== TMDB API INTEGRATION ==========

// @desc Get popular movies from TMDB
// @route GET /movies/tmdb/popular
// @access Public
exports.getPopularMovies = asyncHandler(async (req, res, next) => {
  const { page = 1 } = req.query;
  
  try {
    const data = await tmdbService.getPopularMovies(page);
    
    // Transform the data to include full image URLs
    const transformedResults = data.results.map(movie => ({
      ...tmdbService.transformMovieData(movie),
      poster_url: tmdbService.getImageURL(movie.poster_path),
      backdrop_url: tmdbService.getImageURL(movie.backdrop_path, 'w1280')
    }));

    res.status(200).json({
      status: "Success",
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      data: transformedResults
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});

// @desc Get top rated movies from TMDB
// @route GET /movies/tmdb/top-rated
// @access Public
exports.getTopRatedMovies = asyncHandler(async (req, res, next) => {
  const { page = 1 } = req.query;
  
  try {
    const data = await tmdbService.getTopRatedMovies(page);
    
    const transformedResults = data.results.map(movie => ({
      ...tmdbService.transformMovieData(movie),
      poster_url: tmdbService.getImageURL(movie.poster_path),
      backdrop_url: tmdbService.getImageURL(movie.backdrop_path, 'w1280')
    }));

    res.status(200).json({
      status: "Success",
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      data: transformedResults
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});

// @desc Get movie details from TMDB by ID
// @route GET /movies/tmdb/:id
// @access Public
exports.getTMDBMovieById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  
  try {
    const movie = await tmdbService.getMovieById(id);
    
    const transformedMovie = {
      ...tmdbService.transformMovieData(movie),
      poster_url: tmdbService.getImageURL(movie.poster_path),
      backdrop_url: tmdbService.getImageURL(movie.backdrop_path, 'w1280'),
      runtime: movie.runtime,
      status: movie.status,
      budget: movie.budget,
      revenue: movie.revenue,
      genres: movie.genres,
      production_companies: movie.production_companies,
      credits: movie.credits,
      videos: movie.videos,
      images: movie.images,
      recommendations: movie.recommendations
    };

    res.status(200).json({
      status: "Success",
      data: transformedMovie
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});

// @desc Search movies on TMDB
// @route GET /movies/tmdb/search
// @access Public
exports.searchTMDBMovies = asyncHandler(async (req, res, next) => {
  const { query, page = 1 } = req.query;
  
  if (!query) {
    return next(new ApiError("Search query is required", 400));
  }
  
  try {
    const data = await tmdbService.searchMovies(query, page);
    
    const transformedResults = data.results.map(movie => ({
      ...tmdbService.transformMovieData(movie),
      poster_url: tmdbService.getImageURL(movie.poster_path),
      backdrop_url: tmdbService.getImageURL(movie.backdrop_path, 'w1280')
    }));

    res.status(200).json({
      status: "Success",
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      data: transformedResults
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});

// @desc Get movies by genre from TMDB
// @route GET /movies/tmdb/genre/:genreId
// @access Public
exports.getMoviesByGenre = asyncHandler(async (req, res, next) => {
  const { genreId } = req.params;
  const { page = 1 } = req.query;
  
  try {
    const data = await tmdbService.getMoviesByGenre(genreId, page);
    
    const transformedResults = data.results.map(movie => ({
      ...tmdbService.transformMovieData(movie),
      poster_url: tmdbService.getImageURL(movie.poster_path),
      backdrop_url: tmdbService.getImageURL(movie.backdrop_path, 'w1280')
    }));

    res.status(200).json({
      status: "Success",
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      data: transformedResults
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});

// @desc Get upcoming movies from TMDB
// @route GET /movies/tmdb/upcoming
// @access Public
exports.getUpcomingMovies = asyncHandler(async (req, res, next) => {
  const { page = 1 } = req.query;
  
  try {
    const data = await tmdbService.getUpcomingMovies(page);
    
    const transformedResults = data.results.map(movie => ({
      ...tmdbService.transformMovieData(movie),
      poster_url: tmdbService.getImageURL(movie.poster_path),
      backdrop_url: tmdbService.getImageURL(movie.backdrop_path, 'w1280')
    }));

    res.status(200).json({
      status: "Success",
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      data: transformedResults
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});

// @desc Get movie genres from TMDB
// @route GET /movies/tmdb/genres
// @access Public
exports.getGenres = asyncHandler(async (req, res, next) => {
  try {
    const data = await tmdbService.getGenres();
    
    res.status(200).json({
      status: "Success",
      data: data.genres
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});

// @desc Get movie recommendations from TMDB
// @route GET /movies/tmdb/:id/recommendations
// @access Public
exports.getMovieRecommendations = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { page = 1 } = req.query;
  
  try {
    const data = await tmdbService.getMovieRecommendations(id, page);
    
    const transformedResults = data.results.map(movie => ({
      ...tmdbService.transformMovieData(movie),
      poster_url: tmdbService.getImageURL(movie.poster_path),
      backdrop_url: tmdbService.getImageURL(movie.backdrop_path, 'w1280')
    }));

    res.status(200).json({
      status: "Success",
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      data: transformedResults
    });
  } catch (error) {
    return next(new ApiError(error.message, 500));
  }
});
