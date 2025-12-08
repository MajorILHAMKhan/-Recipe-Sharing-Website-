const express = require('express');
const router = express.Router({ mergeParams: true });
const { protect } = require('../middleware/auth');
const { createReview, getReviewsByRecipe } = require('../controllers/reviewController');

router.route('/')
  .get(getReviewsByRecipe)     // public
  .post(protect, createReview); // private

module.exports = router;
