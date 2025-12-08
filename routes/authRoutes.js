const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getProfile, toggleSaveRecipe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/profile', protect, getProfile);
router.post('/save/:recipeId', protect, toggleSaveRecipe);

module.exports = router;
