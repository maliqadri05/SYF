const express = require('express');
const { createOrUpdateProfile, getProfile, addPortfolioItem, searchProfessionals } = require('../controllers/profileController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.get('/search', searchProfessionals);
router.get('/:id', getProfile);

// Protected routes
router.use(authMiddleware);
router.get('/', getProfile); // get own profile
router.post('/', createOrUpdateProfile);
router.post('/portfolio', addPortfolioItem);

module.exports = router;
