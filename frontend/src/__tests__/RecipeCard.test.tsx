import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import recipeReducer from '../features/recipeSlice';
import RecipeCard from '../components/RecipeCard';
import type { Recipe } from '../types/recipe';

const mockRecipe: Recipe = {
  _id: '1',
  title: 'Test Recipe',
  cookingTime: 30,
  ingredients: ['Ingredient 1', 'Ingredient 2'],
  instructions: ['Step 1', 'Step 2'],
  isCustom: false,
  isFavorite: false,
  reviews: [],
  averageRating: 4.5,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const renderWithProviders = (component: React.ReactElement) => {
  const store = configureStore({
    reducer: {
      recipes: recipeReducer,
    },
  });

  return render(
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>
  );
};

describe('RecipeCard', () => {
  it('renders recipe title', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('Test Recipe')).toBeInTheDocument();
  });

  it('renders cooking time', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('30 min')).toBeInTheDocument();
  });

  it('renders average rating', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('4.5')).toBeInTheDocument();
  });

  it('renders custom badge for custom recipes', () => {
    const customRecipe = { ...mockRecipe, isCustom: true };
    renderWithProviders(<RecipeCard recipe={customRecipe} />);
    expect(screen.getByText('Custom')).toBeInTheDocument();
  });

  it('renders ingredient count', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('2 ingredients')).toBeInTheDocument();
  });
});
