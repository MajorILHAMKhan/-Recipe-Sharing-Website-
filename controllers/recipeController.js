const asyncHandler = require('express-async-handler');
const Recipe = require('../models/Recipe');
const Review = require('../models/Review');
const User = require('../models/User');

// CREATE RECIPE
exports.createRecipe = asyncHandler(async (req, res) => {
  const { title, category, difficulty, time, servings, ingredients, steps } = req.body;

  if (!title || !category) {
    res.status(400);
    throw new Error('Title and category are required');
  }

  if (!req.user || !req.user._id) {
    res.status(401);
    throw new Error('User not authenticated');
  }

  const recipe = await Recipe.create({
    title,
    category,
    difficulty,
    time,
    servings,
    ingredients: Array.isArray(ingredients) ? ingredients : [ingredients],
    steps: Array.isArray(steps) ? steps : [steps],
    image: req.file ? req.file.path : null,
    user: req.user._id,
  });

  // Add recipe to user's submitted array
  const user = await User.findById(req.user._id);
  user.submitted = user.submitted || [];
  user.submitted.push(recipe._id);
  await user.save();

  res.status(201).json(recipe);
});

// GET ALL RECIPES
exports.getRecipes = asyncHandler(async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
});

// GET SINGLE RECIPE
exports.getRecipeById = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id)
    .populate({ path: 'reviews', populate: { path: 'user', select: 'name' } });

  if (!recipe) {
    res.status(404);
    throw new Error('Recipe not found');
  }

  res.json(recipe);
});

// ADD REVIEW
exports.addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) {
    res.status(404);
    throw new Error('Recipe not found');
  }

  const review = await Review.create({ user: req.user._id, recipe: recipe._id, rating, comment });
  recipe.reviews.push(review._id);
  await recipe.save();

  const populatedReview = await Review.findById(review._id).populate('user', 'name');
  res.status(201).json(populatedReview);
});

// UPDATE RECIPE
exports.updateRecipe = asyncHandler(async (req, res) => {
  const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE RECIPE
exports.deleteRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) {
    res.status(404);
    throw new Error('Recipe not found');
  }
  await recipe.remove();
  res.json({ message: 'Recipe deleted' });
});
