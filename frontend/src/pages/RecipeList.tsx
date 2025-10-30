import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  ViewModule as ViewModuleIcon,
  Star as StarIcon,
  Create as CreateIcon,
} from '@mui/icons-material';
import RecipeCard from '../components/RecipeCard';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchRecipes, toggleFavorite, setFilter } from '../features/recipeSlice';

const RecipeList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { recipes, loading, error, filter } = useAppSelector((state) => state.recipes);

  useEffect(() => {
    const filters: any = {};
    if (filter === 'custom') filters.isCustom = true;
    if (filter === 'favorites') filters.isFavorite = true;
    dispatch(fetchRecipes(filters));
  }, [dispatch, filter]);

  const handleFilterChange = (_: React.MouseEvent<HTMLElement>, newFilter: string | null) => {
    if (newFilter !== null) {
      dispatch(setFilter(newFilter as 'all' | 'custom' | 'favorites'));
    }
  };

  const handleToggleFavorite = (id: string) => {
    dispatch(toggleFavorite(id));
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Recipes
        </Typography>
        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={handleFilterChange}
          aria-label="recipe filter"
          size="small"
        >
          <ToggleButton value="all" aria-label="all recipes">
            <ViewModuleIcon sx={{ mr: 1 }} />
            All
          </ToggleButton>
          <ToggleButton value="custom" aria-label="custom recipes">
            <CreateIcon sx={{ mr: 1 }} />
            My Recipes
          </ToggleButton>
          <ToggleButton value="favorites" aria-label="favorite recipes">
            <StarIcon sx={{ mr: 1 }} />
            Favorites
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {recipes.length === 0 ? (
        <Box textAlign="center" py={8}>
          <Typography variant="h6" color="text.secondary">
            {filter === 'custom'
              ? "You haven't created any recipes yet"
              : filter === 'favorites'
                ? "You don't have any favorite recipes yet"
                : 'No recipes found'}
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {recipes.map((recipe) => (
            <Grid item xs={12} sm={6} md={4} key={recipe._id}>
              <RecipeCard recipe={recipe} onToggleFavorite={handleToggleFavorite} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default RecipeList;
