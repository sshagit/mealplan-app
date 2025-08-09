const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mealplan', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
const apiRoutes = require('./routes/api');
const userRoutes = require('./routes/users');
const mealPlanRoutes = require('./routes/mealplans');
const recipeRoutes = require('./routes/recipes');

app.use('/api', apiRoutes);
app.use('/api/users', userRoutes);
app.use('/api/mealplans', mealPlanRoutes);
app.use('/api/recipes', recipeRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'MealPlan API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
