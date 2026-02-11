const Idea = require('../models/Idea');

// @desc    Get all ideas
// @route   GET /api/ideas
// @access  Public
const getIdeas = async (req, res) => {
    try {
        const ideas = await Idea.find().sort({ createdAt: -1 });
        res.json(ideas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single idea by ID
// @route   GET /api/ideas/:id
// @access  Public
const getIdeaById = async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id);
        if (idea) {
            res.json(idea);
        } else {
            res.status(404).json({ message: 'Idea not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new idea
// @route   POST /api/ideas
// @access  Private/Admin
const createIdea = async (req, res) => {
    const { title, description, category, difficulty, techStack } = req.body;

    if (!title || !description || !category || !difficulty) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    try {
        const idea = new Idea({
            title,
            description,
            category,
            difficulty,
            techStack,
        });

        const createdIdea = await idea.save();
        res.status(201).json(createdIdea);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update idea
// @route   PUT /api/ideas/:id
// @access  Private/Admin
const updateIdea = async (req, res) => {
    const { title, description, category, difficulty, techStack } = req.body;

    try {
        const idea = await Idea.findById(req.params.id);

        if (idea) {
            idea.title = title || idea.title;
            idea.description = description || idea.description;
            idea.category = category || idea.category;
            idea.difficulty = difficulty || idea.difficulty;
            idea.techStack = techStack || idea.techStack;

            const updatedIdea = await idea.save();
            res.json(updatedIdea);
        } else {
            res.status(404).json({ message: 'Idea not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete idea
// @route   DELETE /api/ideas/:id
// @access  Private/Admin
const deleteIdea = async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id);

        if (idea) {
            await idea.deleteOne();
            res.json({ message: 'Idea removed' });
        } else {
            res.status(404).json({ message: 'Idea not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getIdeas,
    getIdeaById,
    createIdea,
    updateIdea,
    deleteIdea,
};
