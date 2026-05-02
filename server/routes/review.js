const express = require('express');
const { createReview, getReviewsForProfile } = require('../controllers/reviewController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Public — anyone can read reviews
router.get('/:profileId', getReviewsForProfile);

// Protected — only logged-in users can submit reviews
router.post('/', authMiddleware, createReview);

module.exports = router;
