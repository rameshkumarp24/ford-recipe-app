import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import recipeReducer from '../features/recipeSlice';
import CreateRecipe from '../pages/CreateRecipe';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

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

describe('CreateRecipe', () => {
  it('renders create recipe form', () => {
    renderWithProviders(<CreateRecipe />);
    expect(screen.getByText('Create New Recipe')).toBeInTheDocument();
    expect(screen.getByLabelText(/recipe title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cooking time/i)).toBeInTheDocument();
  });

  it('allows adding ingredients', () => {
    renderWithProviders(<CreateRecipe />);
    const addButton = screen.getByRole('button', { name: /add ingredient/i });
    fireEvent.click(addButton);
    const inputs = screen.getAllByPlaceholderText(/e.g., 2 cups flour/i);
    expect(inputs.length).toBeGreaterThan(0);
  });

  it('allows adding instructions', () => {
    renderWithProviders(<CreateRecipe />);
    const addButton = screen.getByRole('button', { name: /add instruction/i });
    fireEvent.click(addButton);
    const inputs = screen.getAllByPlaceholderText(/e.g., Preheat oven to 350°F/i);
    expect(inputs.length).toBeGreaterThan(0);
  });

  it('shows validation error when submitting empty form', async () => {
    renderWithProviders(<CreateRecipe />);
    const submitButton = screen.getByRole('button', { name: /create recipe/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/please fill in all required fields/i)).toBeInTheDocument();
    });
  });

  it('validates cooking time is greater than 0', async () => {
    renderWithProviders(<CreateRecipe />);
    
    const titleInput = screen.getByLabelText(/recipe title/i);
    const cookingTimeInput = screen.getByLabelText(/cooking time/i);
    
    fireEvent.change(titleInput, { target: { value: 'Test Recipe' } });
    fireEvent.change(cookingTimeInput, { target: { value: '0' } });
    
    const submitButton = screen.getByRole('button', { name: /create recipe/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/please fill in all required fields/i)).toBeInTheDocument();
    });
  });
});
