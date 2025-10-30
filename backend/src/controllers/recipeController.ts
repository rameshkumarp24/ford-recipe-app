import { Request, Response, NextFunction } from 'express';
import { Recipe } from '../models/Recipe';
import { ApiError } from '../middleware/errorHandler';

export class RecipeController {
  // Get all recipes
  static async getAllRecipes(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { isCustom, isFavorite } = req.query;
      
      const filter: any = {};
      if (isCustom !== undefined) filter.isCustom = isCustom === 'true';
      if (isFavorite !== undefined) filter.isFavorite = isFavorite === 'true';

      const recipes = await Recipe.find(filter).sort({ createdAt: -1 });

      res.json({
        success: true,
        count: recipes.length,
        data: recipes,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get recipe by ID
  static async getRecipeById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const recipe = await Recipe.findById(req.params.id);

      if (!recipe) {
        const error: ApiError = new Error('Recipe not found');
        error.statusCode = 404;
        throw error;
      }

      res.json({
        success: true,
        data: recipe,
      });
    } catch (error) {
      next(error);
    }
  }

  // Create new recipe
  static async createRecipe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const recipeData = {
        ...req.body,
        isCustom: true, // All created recipes are custom
      };

      const recipe = await Recipe.create(recipeData);

      res.status(201).json({
        success: true,
        message: 'Recipe created successfully',
        data: recipe,
      });
    } catch (error: any) {
      if (error.name === 'ValidationError') {
        const validationError: ApiError = new Error('Validation failed');
        validationError.statusCode = 400;
        validationError.errors = Object.values(error.errors).map((err: any) => ({
          field: err.path,
          message: err.message,
        }));
        next(validationError);
      } else {
        next(error);
      }
    }
  }

  // Update recipe
  static async updateRecipe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const recipe = await Recipe.findById(req.params.id);

      if (!recipe) {
        const error: ApiError = new Error('Recipe not found');
        error.statusCode = 404;
        throw error;
      }

      // Prevent updating non-custom recipes
      if (!recipe.isCustom) {
        const error: ApiError = new Error('Cannot update non-custom recipes');
        error.statusCode = 403;
        throw error;
      }

      Object.assign(recipe, req.body);
      await recipe.save();

      res.json({
        success: true,
        message: 'Recipe updated successfully',
        data: recipe,
      });
    } catch (error: any) {
      if (error.name === 'ValidationError') {
        const validationError: ApiError = new Error('Validation failed');
        validationError.statusCode = 400;
        validationError.errors = Object.values(error.errors).map((err: any) => ({
          field: err.path,
          message: err.message,
        }));
        next(validationError);
      } else {
        next(error);
      }
    }
  }

  // Delete recipe
  static async deleteRecipe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const recipe = await Recipe.findById(req.params.id);

      if (!recipe) {
        const error: ApiError = new Error('Recipe not found');
        error.statusCode = 404;
        throw error;
      }

      // Prevent deleting non-custom recipes
      if (!recipe.isCustom) {
        const error: ApiError = new Error('Cannot delete non-custom recipes');
        error.statusCode = 403;
        throw error;
      }

      await recipe.deleteOne();

      res.json({
        success: true,
        message: 'Recipe deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  // Toggle favorite
  static async toggleFavorite(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const recipe = await Recipe.findById(req.params.id);

      if (!recipe) {
        const error: ApiError = new Error('Recipe not found');
        error.statusCode = 404;
        throw error;
      }

      recipe.isFavorite = !recipe.isFavorite;
      await recipe.save();

      res.json({
        success: true,
        message: `Recipe ${recipe.isFavorite ? 'added to' : 'removed from'} favorites`,
        data: recipe,
      });
    } catch (error) {
      next(error);
    }
  }

  // Add rating
  static async addRating(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { rating, comment } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        const error: ApiError = new Error('Rating must be between 1 and 5');
        error.statusCode = 400;
        throw error;
      }

      const recipe = await Recipe.findById(req.params.id);

      if (!recipe) {
        const error: ApiError = new Error('Recipe not found');
        error.statusCode = 404;
        throw error;
      }

      recipe.reviews.push({
        rating,
        comment,
        createdAt: new Date(),
      });

      await recipe.save();

      res.json({
        success: true,
        message: 'Rating added successfully',
        data: recipe,
      });
    } catch (error) {
      next(error);
    }
  }

  // Add review
  static async addReview(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { rating, comment } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        const error: ApiError = new Error('Rating must be between 1 and 5');
        error.statusCode = 400;
        throw error;
      }

      if (!comment || comment.trim().length === 0) {
        const error: ApiError = new Error('Review comment is required');
        error.statusCode = 400;
        throw error;
      }

      const recipe = await Recipe.findById(req.params.id);

      if (!recipe) {
        const error: ApiError = new Error('Recipe not found');
        error.statusCode = 404;
        throw error;
      }

      recipe.reviews.push({
        rating,
        comment,
        createdAt: new Date(),
      });

      await recipe.save();

      res.json({
        success: true,
        message: 'Review added successfully',
        data: recipe,
      });
    } catch (error) {
      next(error);
    }
  }
}
