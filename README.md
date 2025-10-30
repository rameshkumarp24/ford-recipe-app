# Ford Recipe App 🍳

A full-stack recipe management application built with React, TypeScript, Redux, Node.js, Express, and MongoDB.

## 📋 Features

- ✅ View all recipes
- ✅ Save recipes to favorites
- ✅ Create custom recipes
- ✅ View custom recipes list
- ✅ View recipe details (cooking time, ingredients, instructions, reviews)
- ✅ Rate recipes (1-5 stars)
- ✅ Add reviews to recipes

## 🏗️ Tech Stack

### Frontend
- React 18 with TypeScript
- Redux Toolkit for state management
- Material-UI (MUI) for UI components
- Vite for fast development and building
- Axios for API calls
- React Testing Library + Jest for testing

### Backend
- Node.js with Express
- TypeScript
- MongoDB with Mongoose
- Express Validator for input validation
- Jest + Supertest for testing

### Code Quality
- ESLint + Prettier
- Husky for git hooks
- GitHub Actions for CI/CD

## 📁 Project Structure

```
ford-recipe-app/
├── frontend/           # React TypeScript application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── features/   # Redux slices
│   │   ├── pages/      # Page components
│   │   ├── services/   # API client
│   │   └── types/      # TypeScript types
│   └── package.json
├── backend/            # Node.js Express API
│   ├── src/
│   │   ├── controllers/# Route handlers
│   │   ├── models/     # Mongoose models
│   │   ├── routes/     # API routes
│   │   ├── middleware/ # Custom middleware
│   │   └── server.ts   # Entry point
│   └── package.json
└── package.json        # Root workspace
```

## 🚀 Getting Started

### Prerequisites

### Prerequisites

- Node.js 18+ and npm
- MongoDB (choose one):
  - Local: MongoDB 7+ via Homebrew
  - Docker: Docker Desktop
  - Cloud: MongoDB Atlas account (free tier)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ford-recipe-app
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Set up environment variables**

   Create `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ford-recipes
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # Option 1: Install locally on macOS
   brew tap mongodb/brew
   brew install mongodb-community@7.0
   brew services start mongodb-community@7.0
   
   # Option 2: Use Docker
   docker run -d -p 27017:27017 --name mongodb mongo:7
   
   # Option 3: Use MongoDB Atlas (free cloud database)
   # Sign up at https://www.mongodb.com/cloud/atlas
   # Update backend/.env with your connection string
   ```

## 🏃‍♂️ Running the Application

### Development Mode

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:5173`

### Production Build

**Build both applications:**
```bash
# From root directory
npm run build

# Or individually:
cd backend && npm run build
cd frontend && npm run build
```

**Run production builds:**
```bash
# Backend
cd backend
npm start

# Frontend (serves the built files)
cd frontend
npm run preview
```

## 🧪 Testing

### Run all tests
```bash
# From root directory
npm test

# Or individually:
cd backend && npm test
cd frontend && npm test
```

### Run tests with coverage
```bash
npm run test:coverage
```

### Run tests in watch mode
```bash
npm run test:watch
```

## 📝 API Documentation

### Base URL
`http://localhost:5000/api`

### Endpoints

#### Recipes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/recipes` | Get all recipes |
| GET | `/recipes/:id` | Get recipe by ID |
| POST | `/recipes` | Create new recipe |
| PUT | `/recipes/:id` | Update recipe |
| DELETE | `/recipes/:id` | Delete recipe |

#### Favorites

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/recipes/:id/favorite` | Toggle favorite status |

#### Ratings & Reviews

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/recipes/:id/rate` | Add/update rating |
| POST | `/recipes/:id/reviews` | Add review |

### Example Request

**Create a Recipe:**
```bash
curl -X POST http://localhost:5000/api/recipes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Spaghetti Carbonara",
    "cookingTime": 20,
    "ingredients": [
      {"name": "Spaghetti", "quantity": "400g"},
      {"name": "Eggs", "quantity": "4"},
      {"name": "Pancetta", "quantity": "200g"}
    ],
    "instructions": [
      "Cook pasta according to package",
      "Fry pancetta until crispy",
      "Mix eggs with parmesan",
      "Combine all ingredients"
    ]
  }'
```

## 🎨 Code Quality

### Linting
```bash
# Check for linting errors
npm run lint

# Fix auto-fixable issues
npm run lint:fix
```

### Formatting
```bash
# Format code with Prettier
npm run format
```

## 🌐 Cloud Deployment Guide

### Frontend (Vercel/Netlify)

**Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from frontend directory
cd frontend
vercel
```

**Netlify:**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy from frontend directory
cd frontend
npm run build
netlify deploy --prod --dir=dist
```

### Backend (Railway/Render)

**Railway:**
1. Create account at railway.app
2. Connect GitHub repository
3. Add MongoDB plugin
4. Set environment variables
5. Deploy from `backend` directory

**Render:**
1. Create account at render.com
2. Create Web Service
3. Connect GitHub repository
4. Set build command: `cd backend && npm install && npm run build`
5. Set start command: `cd backend && npm start`
6. Add environment variables
7. Add MongoDB database (or use MongoDB Atlas)

**Environment Variables for Production:**
```env
PORT=5000
MONGODB_URI=<your-mongodb-atlas-uri>
NODE_ENV=production
FRONTEND_URL=<your-frontend-url>
```

## 🛠️ Development Guidelines

### Commit Messages
Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `test:` Test updates
- `refactor:` Code refactoring

### Code Style
- Use TypeScript strict mode
- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful variable names
- Add comments for complex logic

## 📊 Project Status

- ✅ Core functionality implemented
- ✅ All acceptance criteria met
- ✅ Tests written and passing
- ✅ Code quality tools configured
- ✅ Documentation complete

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is for demonstration purposes as part of the Ford technical assessment.

## 👤 Author

Ramesh Kumar P

---

**Built with ❤️ for Ford**
