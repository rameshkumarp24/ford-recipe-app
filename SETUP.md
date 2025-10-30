# Ford Recipe App - Setup & Testing Guide

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- MongoDB 7+ (running locally or MongoDB Atlas account)
- Git

### Installation

1. **Clone the repository**
   ```bash
   cd /Users/rameshkumarp/Documents/Projects/Ford
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

5. **Set up environment variables**

   Backend (`backend/.env`):
   ```bash
   cp backend/.env.example backend/.env
   ```
   
   Edit `backend/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ford-recipes
   NODE_ENV=development
   ```

   Frontend (`frontend/.env`):
   ```bash
   cp frontend/.env.example frontend/.env
   ```
   
   Edit `frontend/.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

6. **Start MongoDB**
   
   **Option 1: Install MongoDB locally (macOS)**
   ```bash
   # Install MongoDB
   brew tap mongodb/brew
   brew install mongodb-community@7.0
   
   # Start MongoDB service
   brew services start mongodb-community@7.0
   ```
   
   **Option 2: Run MongoDB with Docker**
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo:7
   ```
   
   **Option 3: Use MongoDB Atlas (Cloud)**
   - Sign up at https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get connection string and update `MONGODB_URI` in `backend/.env`

7. **Seed the database**
   ```bash
   cd backend
   npm run seed
   ```
   
   This creates 5 sample recipes (Spaghetti Carbonara, Chicken Tikka Masala, Margherita Pizza, Chocolate Chip Cookies, Greek Salad).

8. **Start the development servers**
   
   Option 1 - Run both from root (recommended):
   ```bash
   # From root directory
   npm run dev
   ```
   
   Option 2 - Run separately:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

9. **Open the application**
   
   Frontend: http://localhost:5173
   Backend API: http://localhost:5000/api

## Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run in watch mode (tests re-run on file changes)
npm run test
```

### Run All Tests (from root)

```bash
npm test
```

## Code Quality

### Linting

```bash
# Lint both projects
npm run lint

# Fix auto-fixable issues
npm run lint:fix

# Lint backend only
cd backend && npm run lint

# Lint frontend only
cd frontend && npm run lint
```

### Pre-commit Hooks

Husky is configured to run linting before commits:

```bash
# Initialize Husky (first time only)
npx husky install

# This will automatically run on git commit
git add .
git commit -m "Your message"
```

## Building for Production

### Backend

```bash
cd backend
npm run build

# Start production server
npm start
```

The compiled code will be in `backend/dist/`.

### Frontend

```bash
cd frontend
npm run build

# Preview production build
npm run preview
```

The built files will be in `frontend/dist/`.

### Build Both (from root)

```bash
npm run build
```

## Testing the Application

### Manual Testing Checklist

1. **View Recipes** ✓
   - Open http://localhost:5173
   - Verify 5 seed recipes are displayed
   - Check recipe cards show title, cooking time, rating

2. **Filter Recipes** ✓
   - Click "All Recipes" - should show all 5
   - Click "My Recipes" - should show none (until you create one)
   - Click "Favorites" - should show none (until you favorite one)

3. **View Recipe Details** ✓
   - Click "View Recipe" on any card
   - Verify ingredients list displays
   - Verify step-by-step instructions display
   - Check cooking time and reviews section

4. **Favorite a Recipe** ✓
   - Click the heart icon on a recipe card
   - It should turn red/filled
   - Navigate to "Favorites" filter
   - Recipe should appear there

5. **Create Custom Recipe** ✓
   - Click "Create Recipe" in header
   - Fill in title (e.g., "My Test Recipe")
   - Set cooking time (e.g., 45 minutes)
   - Add at least one ingredient
   - Add at least one instruction
   - Click "Create Recipe"
   - Should redirect to home
   - New recipe appears with "Custom" badge
   - Filter by "My Recipes" - it should appear

6. **Rate a Recipe** ✓
   - Open any recipe detail page
   - Scroll to "Add Your Review" section
   - Select star rating (1-5)
   - Enter review text
   - Click "Submit Review"
   - Review appears in reviews list
   - Average rating updates

7. **Delete Custom Recipe** ✓
   - Create a custom recipe
   - Open its detail page
   - Click "Delete Recipe" button
   - Confirm deletion
   - Should redirect to home
   - Recipe no longer appears

### API Testing (Using curl)

```bash
# Get all recipes
curl http://localhost:5000/api/recipes

# Get specific recipe
curl http://localhost:5000/api/recipes/{id}

# Create recipe
curl -X POST http://localhost:5000/api/recipes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "API Test Recipe",
    "cookingTime": 30,
    "ingredients": ["Ingredient 1", "Ingredient 2"],
    "instructions": ["Step 1", "Step 2"]
  }'

# Toggle favorite
curl -X PATCH http://localhost:5000/api/recipes/{id}/favorite

# Add rating
curl -X POST http://localhost:5000/api/recipes/{id}/rate \
  -H "Content-Type: application/json" \
  -d '{"rating": 5}'

# Add review
curl -X POST http://localhost:5000/api/recipes/{id}/review \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5,
    "comment": "Delicious!",
    "reviewer": "Test User"
  }'
```

## Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Or check the process
ps aux | grep mongod

# If not installed, install it:
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0

# Check MongoDB connection
mongosh
# Should connect successfully

# If using Docker:
docker ps | grep mongodb
# If not running:
docker start mongodb
```

### Port Already in Use

```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

### Dependencies Issues

```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install

# For both backend and frontend
cd backend && rm -rf node_modules package-lock.json && npm install
cd ../frontend && rm -rf node_modules package-lock.json && npm install
```

### Build Errors

```bash
# Clean builds and rebuild
cd backend && rm -rf dist && npm run build
cd ../frontend && rm -rf dist && npm run build
```

## Project Structure

```
ford-recipe-app/
├── backend/                # Node.js/Express API
│   ├── src/
│   │   ├── models/        # Mongoose schemas
│   │   ├── controllers/   # Request handlers
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Express middleware
│   │   ├── config/        # Database config
│   │   ├── scripts/       # Seed script
│   │   └── __tests__/     # Jest tests
│   └── package.json
├── frontend/              # React/TypeScript app
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── features/      # Redux slices
│   │   ├── services/      # API client
│   │   ├── types/         # TypeScript types
│   │   └── __tests__/     # Vitest tests
│   └── package.json
├── .github/workflows/     # CI/CD configuration
├── README.md
├── DEPLOYMENT.md
└── SETUP.md              # This file
```

## Next Steps

1. ✅ Application is ready for local testing
2. ✅ Run tests to verify functionality
3. ✅ Manual testing of all features
4. 📝 Deploy to cloud (see DEPLOYMENT.md)
5. 📝 Set up CI/CD pipeline with GitHub Actions

## Acceptance Criteria Coverage

- ✅ View list of recipes
- ✅ View detailed recipe information (cooking time, ingredients, instructions)
- ✅ Create custom recipes
- ✅ Save recipes as favorites
- ✅ Rate recipes (1-5 stars)
- ✅ Add text reviews
- ✅ Filter by all/custom/favorites
- ✅ Delete custom recipes
- ✅ Clean, simple UX with Material-UI
- ✅ TypeScript with strict mode
- ✅ Redux for state management
- ✅ Comprehensive tests (backend + frontend)
- ✅ Code quality tools (ESLint, Prettier)
- ✅ Clear documentation

## Support

For issues or questions:
1. Check this SETUP.md guide
2. Review README.md for architecture details
3. Check DEPLOYMENT.md for cloud deployment
4. Review test files for usage examples
