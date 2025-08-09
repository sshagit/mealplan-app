const express = require('express');
const router = express.Router();
const Recipe = require('../models').Recipe;

// Get recipes with filtering
router.get('/', async (req, res) => {
  try {
    const { 
      cuisine, 
      mealType, 
      tags, 
      difficulty, 
      maxPrepTime, 
      search,
      page = 1,
      limit = 20 
    } = req.query;

    // Build filter object
    const filter = {};
    
    if (cuisine) filter.cuisine = cuisine;
    if (mealType) filter.mealType = { $in: mealType.split(',') };
    if (tags) filter.tags = { $in: tags.split(',') };
    if (difficulty) filter.difficulty = difficulty;
    if (maxPrepTime) filter.prepTime = { $lte: parseInt(maxPrepTime) };
    
    // Text search
    if (search) {
      filter.$text = { $search: search };
    }

    const recipes = await Recipe.find(filter)
      .sort({ popularity: -1, rating: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Recipe.countDocuments(filter);

    res.json({
      recipes,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get recipe by ID
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    res.json({ recipe });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get random recipes for meal type
router.get('/random/:mealType', async (req, res) => {
  try {
    const { mealType } = req.params;
    const { cuisine, count = 5 } = req.query;

    const filter = { mealType };
    if (cuisine) filter.cuisine = cuisine;

    const recipes = await Recipe.aggregate([
      { $match: filter },
      { $sample: { size: parseInt(count) } }
    ]);

    res.json({ recipes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new recipe
router.post('/', async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    await recipe.save();

    res.status(201).json({
      message: 'Recipe created successfully',
      recipe
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update recipe popularity
router.post('/:id/select', async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { $inc: { popularity: 1 } },
      { new: true }
    );

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    res.json({ message: 'Recipe popularity updated', recipe });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
