const express = require('express');
const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'MealPlan API is running',
    timestamp: new Date().toISOString()
  });
});

// API version info
router.get('/version', (req, res) => {
  res.json({ 
    version: '1.0.0',
    name: 'MealPlan API',
    description: 'South Indian meal planning application'
  });
});

module.exports = router;
