const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  preferences: {
    breakfast: { 
      type: String, 
      enum: ['south-indian', 'north-indian', 'western', 'continental'],
      default: 'south-indian'
    },
    lunch: { 
      type: String, 
      enum: ['south-indian', 'north-indian', 'western', 'continental'],
      default: 'south-indian'
    },
    snacks: { 
      type: String, 
      enum: ['south-indian', 'north-indian', 'western', 'continental'],
      default: 'south-indian'
    },
    dinner: { 
      type: String, 
      enum: ['south-indian', 'north-indian', 'western', 'continental'],
      default: 'south-indian'
    },
    dietaryRestrictions: [String], // ['vegetarian', 'vegan', 'gluten-free', etc.]
    spiceLevel: { type: String, enum: ['mild', 'medium', 'spicy'], default: 'medium' }
  },
  nutritionGoals: {
    dailyCalories: { type: Number, default: 2000 },
    protein: { type: Number, default: 50 }, // grams
    carbs: { type: Number, default: 250 }, // grams
    fat: { type: Number, default: 65 } // grams
  },
  mealHistory: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'MealPlan' 
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
