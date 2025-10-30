import mongoose, { Schema, Document } from 'mongoose';
import { IRecipe, IIngredient, IReview } from '../types/recipe.types';

export interface IRecipeDocument extends Omit<IRecipe, '_id'>, Document {
  calculateAverageRating(): void;
}

const IngredientSchema = new Schema<IIngredient>({
  name: {
    type: String,
    required: [true, 'Ingredient name is required'],
    trim: true,
  },
  quantity: {
    type: String,
    required: [true, 'Ingredient quantity is required'],
    trim: true,
  },
});

const ReviewSchema = new Schema<IReview>(
  {
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

const RecipeSchema = new Schema<IRecipeDocument>(
  {
    title: {
      type: String,
      required: [true, 'Recipe title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    cookingTime: {
      type: Number,
      required: [true, 'Cooking time is required'],
      min: [1, 'Cooking time must be at least 1 minute'],
    },
    ingredients: {
      type: [IngredientSchema],
      required: [true, 'At least one ingredient is required'],
      validate: {
        validator: (v: IIngredient[]) => v && v.length > 0,
        message: 'Recipe must have at least one ingredient',
      },
    },
    instructions: {
      type: [String],
      required: [true, 'Instructions are required'],
      validate: {
        validator: (v: string[]) => v && v.length > 0,
        message: 'Recipe must have at least one instruction step',
      },
    },
    reviews: {
      type: [ReviewSchema],
      default: [],
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
    isCustom: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Method to calculate average rating
RecipeSchema.methods.calculateAverageRating = function () {
  if (this.reviews.length === 0) {
    this.averageRating = 0;
    return;
  }

  const sum = this.reviews.reduce((acc: number, review: IReview) => acc + review.rating, 0);
  this.averageRating = Math.round((sum / this.reviews.length) * 10) / 10; // Round to 1 decimal
};

// Middleware to calculate average rating before saving
RecipeSchema.pre('save', function (next) {
  this.calculateAverageRating();
  next();
});

// Index for faster queries
RecipeSchema.index({ title: 'text' });
RecipeSchema.index({ isFavorite: 1 });
RecipeSchema.index({ isCustom: 1 });

export const Recipe = mongoose.model<IRecipeDocument>('Recipe', RecipeSchema);
