const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  cuisine: { 
    type: String, 
    enum: ['south-indian', 'north-indian', 'western', 'continental'],
    required: true 
  },
  mealType: { 
    type: [String], 
    enum: ['breakfast', 'lunch', 'snacks', 'dinner'],
    required: true 
  },
  ingredients: [{
    name: String,
    quantity: String,
    unit: String
  }],
  instructions: [String],
  prepTime: Number, // minutes
  cookTime: Number, // minutes
  servings: { type: Number, default: 2 },
  difficulty: { 
    type: String, 
    enum: ['easy', 'medium', 'hard'], 
    default: 'medium' 
  },
  nutrition: {
    calories: { type: Number, default: 0 },
    protein: { type: Number, default: 0 }, // grams
    carbs: { type: Number, default: 0 }, // grams
    fat: { type: Number, default: 0 }, // grams
    fiber: { type: Number, default: 0 }, // grams
    sodium: { type: Number, default: 0 }, // mg
    sugar: { type: Number, default: 0 } // grams
  },
  tags: [String], // ['vegetarian', 'vegan', 'gluten-free', 'spicy', 'sweet', etc.]
  region: String, // 'tamil-nadu', 'kerala', 'karnataka', 'andhra-pradesh'
  source: String, // 'archana-kitchen', 'kaggle', 'mendeley', 'generated'
  imageUrl: String,
  rating: { type: Number, min: 0, max: 5, default: 0 },
  popularity: { type: Number, default: 0 }, // how often it's been selected
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Indexes for efficient searching
RecipeSchema.index({ cuisine: 1, mealType: 1 });
RecipeSchema.index({ tags: 1 });
RecipeSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Recipe', RecipeSchema);
