const express = require('express');
const router = express.Router();
const {
    getIdeas,
    getIdeaById,
    createIdea,
    updateIdea,
    deleteIdea,
} = require('../controllers/ideaController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.route('/').get(getIdeas).post(protect, admin, createIdea);
router.route('/:id').get(getIdeaById).put(protect, admin, updateIdea).delete(protect, admin, deleteIdea);

module.exports = router;
