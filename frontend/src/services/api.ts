import axios from 'axios';
import { Recipe, CreateRecipeDto, AddReviewDto, ApiResponse } from '../types/recipe';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const recipeApi = {
  // Get all recipes
  getAllRecipes: async (filters?: { isCustom?: boolean; isFavorite?: boolean }) => {
    const params = new URLSearchParams();
    if (filters?.isCustom !== undefined) params.append('isCustom', String(filters.isCustom));
    if (filters?.isFavorite !== undefined) params.append('isFavorite', String(filters.isFavorite));

    const response = await api.get<ApiResponse<Recipe[]>>(`/recipes?${params.toString()}`);
    return response.data;
  },

  // Get recipe by ID
  getRecipeById: async (id: string) => {
    const response = await api.get<ApiResponse<Recipe>>(`/recipes/${id}`);
    return response.data;
  },

  // Create new recipe
  createRecipe: async (recipe: CreateRecipeDto) => {
    const response = await api.post<ApiResponse<Recipe>>('/recipes', recipe);
    return response.data;
  },

  // Update recipe
  updateRecipe: async (id: string, recipe: Partial<CreateRecipeDto>) => {
    const response = await api.put<ApiResponse<Recipe>>(`/recipes/${id}`, recipe);
    return response.data;
  },

  // Delete recipe
  deleteRecipe: async (id: string) => {
    const response = await api.delete<ApiResponse<void>>(`/recipes/${id}`);
    return response.data;
  },

  // Toggle favorite
  toggleFavorite: async (id: string) => {
    const response = await api.post<ApiResponse<Recipe>>(`/recipes/${id}/favorite`);
    return response.data;
  },

  // Add rating
  addRating: async (id: string, review: AddReviewDto) => {
    const response = await api.post<ApiResponse<Recipe>>(`/recipes/${id}/rate`, review);
    return response.data;
  },

  // Add review
  addReview: async (id: string, review: AddReviewDto) => {
    const response = await api.post<ApiResponse<Recipe>>(`/recipes/${id}/reviews`, review);
    return response.data;
  },
};
