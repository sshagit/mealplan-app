const mongoose = require('mongoose');

const MealPlanSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  meals: {
    breakfast: { 
      recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' },
      plannedAt: { type: Date, default: Date.now },
      consumed: { type: Boolean, default: false }
    },
    lunch: { 
      recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' },
      plannedAt: { type: Date, default: Date.now },
      consumed: { type: Boolean, default: false }
    },
    snacks: { 
      recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' },
      plannedAt: { type: Date, default: Date.now },
      consumed: { type: Boolean, default: false }
    },
    dinner: { 
      recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' },
      plannedAt: { type: Date, default: Date.now },
      consumed: { type: Boolean, default: false }
    }
  },
  totalNutrition: {
    calories: { type: Number, default: 0 },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fat: { type: Number, default: 0 },
    fiber: { type: Number, default: 0 }
  },
  generatedBy: { type: String, default: 'azure-openai' },
  createdAt: { type: Date, default: Date.now }
});

// Index for efficient querying
MealPlanSchema.index({ user: 1, date: 1 });

module.exports = mongoose.model('MealPlan', MealPlanSchema);
