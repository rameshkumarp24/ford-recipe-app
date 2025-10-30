import express from 'express';
import { RecipeController } from '../controllers/recipeController';

const router = express.Router();

// Recipe CRUD routes
router.get('/', RecipeController.getAllRecipes);
router.get('/:id', RecipeController.getRecipeById);
router.post('/', RecipeController.createRecipe);
router.put('/:id', RecipeController.updateRecipe);
router.delete('/:id', RecipeController.deleteRecipe);

// Favorite route
router.post('/:id/favorite', RecipeController.toggleFavorite);

// Rating and review routes
router.post('/:id/rate', RecipeController.addRating);
router.post('/:id/reviews', RecipeController.addReview);

export default router;
