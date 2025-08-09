# 🍛 MealPlan - South Indian Meal Planning App

A full-stack meal planning application tailored for South Indian households, featuring AI-powered meal suggestions, cultural authenticity, and intelligent nutrition planning.

## ✨ Features

### 🎯 Core Functionality
- **Personalized Meal Planning**: AI-powered daily meal plans for breakfast, lunch, snacks, and dinner
- **Cultural Authenticity**: Authentic South Indian recipes from Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh
- **Smart Variety**: Intelligent meal rotation to avoid repetition while ensuring nutritional balance
- **Nutrition Guidelines**: Based on Indian government, WHO, and UN nutrition standards
- **User Preferences**: Customizable cuisine preferences for each meal type

### 🎨 Cultural Design
- **Warm Color Palette**: Saffron orange, turmeric yellow, curry leaf green
- **Regional Motifs**: Traditional patterns and food imagery
- **Typography**: Blend of modern (Poppins) and traditional (Playfair Display) fonts
- **Mobile-First**: Responsive design optimized for Indian households

### 🚀 Technology Stack

#### Backend
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with bcrypt password hashing
- **AI Integration**: Azure OpenAI (placeholder implemented)
- **Architecture**: Modular REST API with service layer

#### Frontend
- **Framework**: React 18 with React Router
- **Styling**: Styled Components with theme system
- **State Management**: React Query for server state
- **Animations**: Framer Motion for smooth transitions
- **UI/UX**: Mobile-responsive with cultural theming

## 🏗️ Architecture

### Backend Structure
```
backend/
├── models/           # MongoDB schemas
│   ├── User.js       # User profiles and preferences
│   ├── Recipe.js     # Recipe database
│   ├── MealPlan.js   # Daily meal plans
│   └── NutritionProfile.js # Nutrition standards
├── routes/           # API endpoints
│   ├── users.js      # Authentication & user management
│   ├── recipes.js    # Recipe CRUD operations
│   ├── mealplans.js  # Meal planning logic
│   └── api.js        # Health checks
├── services/         # Business logic
│   └── mealPlanService.js # AI meal planning
└── server.js         # Express app entry point
```

### Frontend Structure
```
frontend/src/
├── components/       # Reusable UI components
│   └── Layout.js     # Main app layout with navigation
├── pages/           # Route components
│   ├── Home.js      # Landing page
│   ├── Login.js     # User authentication
│   ├── Register.js  # User registration
│   └── Dashboard.js # Main app dashboard
├── styles/          # Design system
│   ├── theme.js     # Color palette & typography
│   └── components.js # Styled components
├── services/        # API integration
│   └── api.js       # HTTP client with interceptors
└── hooks/           # Custom React hooks
    └── useAuth.js   # Authentication context
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 16.mealplan
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create environment file
   cp .env.example .env
   # Edit .env with your configuration
   
   # Start the server
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   
   # Start the development server
   npm start
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Environment Configuration

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mealplan
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development

# Optional: Azure OpenAI Configuration
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_KEY=your-api-key
```

## 📊 Data Integration

### Recipe Sources
The app is designed to integrate with:
- [Indian Food Recipes Dataset - Archana's Kitchen](https://github.com/nileshely/Indian-Food)
- [Indian Food Nutritional Values - Kaggle](https://www.kaggle.com/datasets/batthulavinay/indian-food-nutrition)
- [6000+ Indian Recipes - Mendeley](https://data.mendeley.com/datasets/xsphgmmh7b/1)

### Nutrition Standards
- Indian Government Nutrition Guidelines
- WHO Recommended Daily Allowances
- UN Food and Agriculture Organization standards

## 🔮 Future Enhancements

### Planned Features
- **Ingredient-Based Suggestions**: Meal recommendations based on available ingredients
- **Multi-Cuisine Support**: Extension to other regional Indian cuisines
- **Shopping Lists**: Automated grocery lists from meal plans
- **Nutrition Analytics**: Detailed nutrition tracking and insights
- **Family Sharing**: Multi-user households with shared meal planning
- **Voice Integration**: Voice commands for hands-free planning

### Technical Roadmap
- Azure OpenAI integration for intelligent meal optimization
- Real-time synchronization for family members
- Progressive Web App (PWA) features
- Recipe rating and review system
- Integration with grocery delivery services

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for:
- Code style and conventions
- Pull request process
- Issue reporting
- Feature requests

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Traditional South Indian recipe sources
- Nutrition guideline authorities (Indian Govt, WHO, UN)
- Open source recipe datasets
- Cultural design inspiration from South Indian art and textiles

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

---

**Built with ❤️ for South Indian households**

*Bringing tradition and technology together, one meal at a time.*
