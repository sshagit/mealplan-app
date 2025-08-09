const express = require('express');
const router = express.Router();
const MealPlan = require('../models').MealPlan;
const User = require('../models').User;
const Recipe = require('../models').Recipe;
const MealPlanService = require('../services/mealPlanService');

// Generate meal plan for user
router.post('/generate', async (req, res) => {
  try {
    const { userId, date, preferences = {} } = req.body;

    // Get user preferences
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Merge user preferences with request preferences
    const finalPreferences = {
      ...user.preferences,
      ...preferences
    };

    // Get recent meal history to avoid repetition
    const recentMealPlans = await MealPlan.find({
      user: userId,
      date: { 
        $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
      }
    }).populate('meals.breakfast.recipe meals.lunch.recipe meals.snacks.recipe meals.dinner.recipe');

    // Generate meal plan using AI service
    const generatedMealPlan = await MealPlanService.generateMealPlan({
      user,
      preferences: finalPreferences,
      nutritionGoals: user.nutritionGoals,
      recentMealPlans,
      targetDate: new Date(date)
    });

    res.json({
      message: 'Meal plan generated successfully',
      mealPlan: generatedMealPlan
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save meal plan
router.post('/save', async (req, res) => {
  try {
    const { userId, date, meals } = req.body;

    // Check if meal plan already exists for this date
    const existingPlan = await MealPlan.findOne({
      user: userId,
      date: new Date(date)
    });

    let mealPlan;
    if (existingPlan) {
      // Update existing plan
      existingPlan.meals = meals;
      existingPlan.totalNutrition = await MealPlanService.calculateTotalNutrition(meals);
      mealPlan = await existingPlan.save();
    } else {
      // Create new plan
      mealPlan = new MealPlan({
        user: userId,
        date: new Date(date),
        meals,
        totalNutrition: await MealPlanService.calculateTotalNutrition(meals)
      });
      await mealPlan.save();

      // Add to user's meal history
      await User.findByIdAndUpdate(userId, {
        $push: { mealHistory: mealPlan._id }
      });
    }

    await mealPlan.populate('meals.breakfast.recipe meals.lunch.recipe meals.snacks.recipe meals.dinner.recipe');

    res.json({
      message: 'Meal plan saved successfully',
      mealPlan
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get meal plan for specific date
router.get('/:userId/:date', async (req, res) => {
  try {
    const { userId, date } = req.params;

    const mealPlan = await MealPlan.findOne({
      user: userId,
      date: new Date(date)
    }).populate('meals.breakfast.recipe meals.lunch.recipe meals.snacks.recipe meals.dinner.recipe');

    if (!mealPlan) {
      return res.status(404).json({ error: 'Meal plan not found for this date' });
    }

    res.json({ mealPlan });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get meal plans for date range
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;

    const filter = { user: userId };
    
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const mealPlans = await MealPlan.find(filter)
      .populate('meals.breakfast.recipe meals.lunch.recipe meals.snacks.recipe meals.dinner.recipe')
      .sort({ date: -1 });

    res.json({ mealPlans });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark meal as consumed
router.post('/:mealPlanId/consume', async (req, res) => {
  try {
    const { mealPlanId } = req.params;
    const { mealType } = req.body; // 'breakfast', 'lunch', 'snacks', 'dinner'

    const mealPlan = await MealPlan.findById(mealPlanId);
    if (!mealPlan) {
      return res.status(404).json({ error: 'Meal plan not found' });
    }

    if (mealPlan.meals[mealType]) {
      mealPlan.meals[mealType].consumed = true;
      await mealPlan.save();
    }

    res.json({
      message: 'Meal marked as consumed',
      mealPlan
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
