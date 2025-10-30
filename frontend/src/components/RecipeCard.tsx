import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Chip,
  Box,
  Rating,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  AccessTime as AccessTimeIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import { Recipe } from '../types/recipe';
import { useNavigate } from 'react-router-dom';

interface RecipeCardProps {
  recipe: Recipe;
  onToggleFavorite: (id: string) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onToggleFavorite }) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography variant="h6" component="h2" gutterBottom>
            {recipe.title}
          </Typography>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe._id);
            }}
            color="error"
          >
            {recipe.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <AccessTimeIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {recipe.cookingTime} mins
          </Typography>
          {recipe.isCustom && (
            <Chip label="Custom" size="small" color="primary" variant="outlined" />
          )}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Rating value={recipe.averageRating} precision={0.5} size="small" readOnly />
          <Typography variant="body2" color="text.secondary">
            ({recipe.reviews.length} {recipe.reviews.length === 1 ? 'review' : 'reviews'})
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          {recipe.ingredients.length} ingredients • {recipe.instructions.length} steps
        </Typography>
      </CardContent>

      <CardActions>
        <IconButton
          size="small"
          color="primary"
          onClick={() => navigate(`/recipes/${recipe._id}`)}
          sx={{ ml: 'auto' }}
        >
          <VisibilityIcon />
          <Typography variant="button" sx={{ ml: 0.5 }}>
            View Recipe
          </Typography>
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default RecipeCard;
