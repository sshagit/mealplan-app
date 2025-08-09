const Recipe = require('../models').Recipe;
const axios = require('axios');

class MealPlanService {
  
  // Generate meal plan using Azure OpenAI and recipe database
  static async generateMealPlan({ user, preferences, nutritionGoals, recentMealPlans, targetDate }) {
    try {
      // Get recently used recipe IDs to avoid repetition
      const recentRecipeIds = this.getRecentRecipeIds(recentMealPlans);
      
      // Generate meals for each type
      const meals = {
        breakfast: await this.selectMealForType('breakfast', preferences.breakfast, recentRecipeIds, nutritionGoals),
        lunch: await this.selectMealForType('lunch', preferences.lunch, recentRecipeIds, nutritionGoals),
        snacks: await this.selectMealForType('snacks', preferences.snacks, recentRecipeIds, nutritionGoals),
        dinner: await this.selectMealForType('dinner', preferences.dinner, recentRecipeIds, nutritionGoals)
      };

      // Calculate total nutrition
      const totalNutrition = await this.calculateTotalNutrition(meals);

      // Use Azure OpenAI to optimize the meal plan if needed
      const optimizedMeals = await this.optimizeWithAI(meals, nutritionGoals, user.preferences);

      return {
        date: targetDate,
        user: user._id,
        meals: optimizedMeals,
        totalNutrition,
        generatedBy: 'azure-openai'
      };

    } catch (error) {
      console.error('Error generating meal plan:', error);
      throw error;
    }
  }

  // Select recipe for specific meal type
  static async selectMealForType(mealType, cuisinePreference, excludeIds = [], nutritionGoals = {}) {
    try {
      const filter = {
        mealType: mealType,
        cuisine: cuisinePreference,
        _id: { $nin: excludeIds }
      };

      // Get recipes matching criteria
      const recipes = await Recipe.find(filter)
        .sort({ popularity: -1, rating: -1 })
        .limit(10);

      if (recipes.length === 0) {
        // Fallback: get any recipe for this meal type
        const fallbackRecipes = await Recipe.find({ 
          mealType: mealType,
          _id: { $nin: excludeIds }
        }).limit(5);
        
        if (fallbackRecipes.length > 0) {
          const selectedRecipe = fallbackRecipes[Math.floor(Math.random() * fallbackRecipes.length)];
          return {
            recipe: selectedRecipe._id,
            plannedAt: new Date(),
            consumed: false
          };
        }
        
        throw new Error(`No recipes found for ${mealType}`);
      }

      // Use AI to select the best recipe based on nutrition goals
      const selectedRecipe = await this.selectBestRecipeWithAI(recipes, nutritionGoals);
      
      return {
        recipe: selectedRecipe._id,
        plannedAt: new Date(),
        consumed: false
      };

    } catch (error) {
      console.error(`Error selecting meal for ${mealType}:`, error);
      throw error;
    }
  }

  // Get recently used recipe IDs from meal history
  static getRecentRecipeIds(recentMealPlans) {
    const recipeIds = [];
    
    recentMealPlans.forEach(plan => {
      Object.values(plan.meals).forEach(meal => {
        if (meal.recipe) {
          recipeIds.push(meal.recipe._id);
        }
      });
    });

    return recipeIds;
  }

  // Calculate total nutrition for a set of meals
  static async calculateTotalNutrition(meals) {
    let totalNutrition = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0
    };

    for (const mealType of Object.keys(meals)) {
      const meal = meals[mealType];
      if (meal && meal.recipe) {
        const recipe = await Recipe.findById(meal.recipe);
        if (recipe && recipe.nutrition) {
          totalNutrition.calories += recipe.nutrition.calories || 0;
          totalNutrition.protein += recipe.nutrition.protein || 0;
          totalNutrition.carbs += recipe.nutrition.carbs || 0;
          totalNutrition.fat += recipe.nutrition.fat || 0;
          totalNutrition.fiber += recipe.nutrition.fiber || 0;
        }
      }
    }

    return totalNutrition;
  }

  // Use Azure OpenAI to select best recipe based on nutrition goals
  static async selectBestRecipeWithAI(recipes, nutritionGoals) {
    // For now, implement basic logic. TODO: Integrate with Azure OpenAI
    
    // Simple scoring based on nutrition goals
    const scoredRecipes = recipes.map(recipe => {
      let score = 0;
      
      // Score based on how well it fits nutrition goals
      if (nutritionGoals.dailyCalories) {
        const targetCaloriesPerMeal = nutritionGoals.dailyCalories / 4;
        const caloriesDiff = Math.abs((recipe.nutrition.calories || 0) - targetCaloriesPerMeal);
        score += Math.max(0, 100 - caloriesDiff / 10);
      }

      // Add points for popularity and rating
      score += (recipe.popularity || 0) * 0.1;
      score += (recipe.rating || 0) * 10;

      return { recipe, score };
    });

    // Sort by score and return the best one
    scoredRecipes.sort((a, b) => b.score - a.score);
    return scoredRecipes[0].recipe;
  }

  // Optimize meal plan using Azure OpenAI
  static async optimizeWithAI(meals, nutritionGoals, userPreferences) {
    // TODO: Implement Azure OpenAI integration
    // For now, return meals as-is
    
    try {
      // This is where we would call Azure OpenAI to optimize the meal selection
      // based on variety, nutrition balance, user preferences, etc.
      
      // const prompt = this.buildOptimizationPrompt(meals, nutritionGoals, userPreferences);
      // const optimizedPlan = await this.callAzureOpenAI(prompt);
      
      return meals;
    } catch (error) {
      console.error('Error optimizing with AI:', error);
      return meals; // Fallback to original meals
    }
  }

  // Build prompt for Azure OpenAI optimization
  static buildOptimizationPrompt(meals, nutritionGoals, userPreferences) {
    return `
      Optimize this South Indian meal plan:
      Current meals: ${JSON.stringify(meals)}
      Nutrition goals: ${JSON.stringify(nutritionGoals)}
      User preferences: ${JSON.stringify(userPreferences)}
      
      Please suggest improvements for variety, nutrition balance, and cultural authenticity.
    `;
  }

  // Call Azure OpenAI API (placeholder)
  static async callAzureOpenAI(prompt) {
    // TODO: Implement actual Azure OpenAI API call
    const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
    const apiKey = process.env.AZURE_OPENAI_API_KEY;
    
    if (!endpoint || !apiKey) {
      console.log('Azure OpenAI not configured, using fallback logic');
      return null;
    }

    try {
      // const response = await axios.post(`${endpoint}/openai/deployments/gpt-4/completions`, {
      //   prompt,
      //   max_tokens: 1000,
      //   temperature: 0.7
      // }, {
      //   headers: {
      //     'api-key': apiKey,
      //     'Content-Type': 'application/json'
      //   }
      // });
      
      // return response.data;
      return null; // Placeholder
    } catch (error) {
      console.error('Azure OpenAI API error:', error);
      return null;
    }
  }
}

module.exports = MealPlanService;
