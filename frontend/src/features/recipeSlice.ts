import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Recipe, CreateRecipeDto, AddReviewDto } from '../types/recipe';
import { recipeApi } from '../services/api';

interface RecipeState {
  recipes: Recipe[];
  selectedRecipe: Recipe | null;
  loading: boolean;
  error: string | null;
  filter: 'all' | 'custom' | 'favorites';
}

const initialState: RecipeState = {
  recipes: [],
  selectedRecipe: null,
  loading: false,
  error: null,
  filter: 'all',
};

// Async thunks
export const fetchRecipes = createAsyncThunk(
  'recipes/fetchRecipes',
  async (filters?: { isCustom?: boolean; isFavorite?: boolean }) => {
    const response = await recipeApi.getAllRecipes(filters);
    return response.data;
  }
);

export const fetchRecipeById = createAsyncThunk(
  'recipes/fetchRecipeById',
  async (id: string) => {
    const response = await recipeApi.getRecipeById(id);
    return response.data;
  }
);

export const createRecipe = createAsyncThunk(
  'recipes/createRecipe',
  async (recipe: CreateRecipeDto) => {
    const response = await recipeApi.createRecipe(recipe);
    return response.data;
  }
);

export const deleteRecipe = createAsyncThunk('recipes/deleteRecipe', async (id: string) => {
  await recipeApi.deleteRecipe(id);
  return id;
});

export const toggleFavorite = createAsyncThunk('recipes/toggleFavorite', async (id: string) => {
  const response = await recipeApi.toggleFavorite(id);
  return response.data;
});

export const addReview = createAsyncThunk(
  'recipes/addReview',
  async ({ id, review }: { id: string; review: AddReviewDto }) => {
    const response = await recipeApi.addReview(id, review);
    return response.data;
  }
);

const recipeSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<'all' | 'custom' | 'favorites'>) => {
      state.filter = action.payload;
    },
    clearSelectedRecipe: (state) => {
      state.selectedRecipe = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch recipes
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes = action.payload;
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch recipes';
      });

    // Fetch recipe by ID
    builder
      .addCase(fetchRecipeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipeById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedRecipe = action.payload;
      })
      .addCase(fetchRecipeById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch recipe';
      });

    // Create recipe
    builder
      .addCase(createRecipe.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createRecipe.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes.unshift(action.payload);
      })
      .addCase(createRecipe.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create recipe';
      });

    // Delete recipe
    builder
      .addCase(deleteRecipe.fulfilled, (state, action) => {
        state.recipes = state.recipes.filter((recipe) => recipe._id !== action.payload);
      })
      .addCase(deleteRecipe.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to delete recipe';
      });

    // Toggle favorite
    builder
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        const index = state.recipes.findIndex((recipe) => recipe._id === action.payload._id);
        if (index !== -1) {
          state.recipes[index] = action.payload;
        }
        if (state.selectedRecipe?._id === action.payload._id) {
          state.selectedRecipe = action.payload;
        }
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to update favorite';
      });

    // Add review
    builder
      .addCase(addReview.fulfilled, (state, action) => {
        const index = state.recipes.findIndex((recipe) => recipe._id === action.payload._id);
        if (index !== -1) {
          state.recipes[index] = action.payload;
        }
        if (state.selectedRecipe?._id === action.payload._id) {
          state.selectedRecipe = action.payload;
        }
      })
      .addCase(addReview.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to add review';
      });
  },
});

export const { setFilter, clearSelectedRecipe, clearError } = recipeSlice.actions;
export default recipeSlice.reducer;
