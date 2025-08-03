const express = require("express");
const {
  createReview,
  getAllReviews,
  updateReview,
} = require("../Controllers/reviewController");
const { deleteMovie } = require("../Controllers/moviesController");

const router = express.Router({ mergeParams: true });

router.route("/").post(createReview).get(getAllReviews);

router.route("/:id").put(updateReview).delete(deleteMovie);

module.exports = router;
