// controllers/reviewController.js
const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Recipe = require('../models/Recipe');

// Add new review
exports.addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const recipeId = req.params.id;

  if (!rating || !comment) {
    res.status(400);
    throw new Error("Rating and comment are required");
  }

  const review = await Review.create({
    user: req.user._id,
    recipe: recipeId,
    rating,
    comment
  });

  const recipe = await Recipe.findById(recipeId);
  recipe.reviews.push(review._id);
  await recipe.save();

  // Return review with user populated
  const populatedReview = await Review.findById(review._id).populate('user', 'name');
  res.status(201).json(populatedReview);
});
