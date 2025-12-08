const express = require('express');
const router = express.Router();
const multer = require('multer');
const { protect } = require('../middleware/auth');
const {
  createRecipe, getRecipes, getRecipeById, updateRecipe, deleteRecipe, addReview
} = require('../controllers/recipeController');

// Multer for images
const storage = multer.diskStorage({
  destination(req, file, cb) { cb(null, 'uploads/'); },
  filename(req, file, cb) { cb(null, `${Date.now()}-${file.originalname}`); }
});
const upload = multer({ storage });

// Routes
router.route('/')
  .get(getRecipes)
  .post(protect, upload.single('image'), createRecipe);

router.route('/:id')
  .get(getRecipeById)
  .put(protect, updateRecipe)
  .delete(protect, deleteRecipe);

router.route('/:id/reviews').post(protect, addReview);

module.exports = router;
