const mongoose = require('mongoose');

const NutritionProfileSchema = new mongoose.Schema({
  name: String,
  description: String,
  ageGroup: String, // 'child', 'teen', 'adult', 'senior'
  gender: String, // 'male', 'female', 'other'
  activityLevel: String, // 'sedentary', 'light', 'moderate', 'active', 'very-active'
  goals: {
    dailyCalories: Number,
    protein: Number, // grams
    carbs: Number, // grams
    fat: Number, // grams
    fiber: Number, // grams
    vitamins: {
      vitaminA: Number, // mcg
      vitaminC: Number, // mg
      vitaminD: Number, // mcg
      iron: Number, // mg
      calcium: Number // mg
    }
  },
  source: String, // 'indian-govt', 'who', 'un', 'custom'
  isDefault: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('NutritionProfile', NutritionProfileSchema);
