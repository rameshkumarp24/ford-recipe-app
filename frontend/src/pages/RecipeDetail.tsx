import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Chip,
  IconButton,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  Rating,
  TextField,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  AccessTime as AccessTimeIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ArrowBack as ArrowBackIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  fetchRecipeById,
  toggleFavorite,
  addReview,
  deleteRecipe,
  clearSelectedRecipe,
} from '../features/recipeSlice';

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedRecipe: recipe, loading, error } = useAppSelector((state) => state.recipes);

  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchRecipeById(id));
    }
    return () => {
      dispatch(clearSelectedRecipe());
    };
  }, [dispatch, id]);

  const handleToggleFavorite = () => {
    if (recipe) {
      dispatch(toggleFavorite(recipe._id));
    }
  };

  const handleSubmitReview = () => {
    if (recipe && rating > 0) {
      dispatch(addReview({ id: recipe._id, review: { rating, comment } }));
      setRating(0);
      setComment('');
    }
  };

  const handleDelete = async () => {
    if (recipe) {
      await dispatch(deleteRecipe(recipe._id));
      navigate('/');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !recipe) {
    return (
      <Box>
        <Alert severity="error">{error || 'Recipe not found'}</Alert>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Back to Recipes
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate('/')} sx={{ mr: 2 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
          {recipe.title}
        </Typography>
        <IconButton onClick={handleToggleFavorite} color="error">
          {recipe.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        {recipe.isCustom && (
          <IconButton onClick={() => setDeleteDialogOpen(true)} color="error">
            <DeleteIcon />
          </IconButton>
        )}
      </Box>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          <Chip icon={<AccessTimeIcon />} label={`${recipe.cookingTime} minutes`} />
          {recipe.isCustom && <Chip label="Custom Recipe" color="primary" variant="outlined" />}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Rating value={recipe.averageRating} precision={0.5} readOnly />
            <Typography variant="body2" color="text.secondary">
              ({recipe.reviews.length})
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Ingredients
        </Typography>
        <List>
          {recipe.ingredients.map((ingredient, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={`${ingredient.quantity} ${ingredient.name}`}
                primaryTypographyProps={{ variant: 'body1' }}
              />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Instructions
        </Typography>
        <List>
          {recipe.instructions.map((instruction, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={`${index + 1}. ${instruction}`}
                primaryTypographyProps={{ variant: 'body1' }}
              />
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Reviews Section */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Reviews ({recipe.reviews.length})
        </Typography>

        {recipe.reviews.length > 0 ? (
          <List>
            {recipe.reviews.map((review, index) => (
              <React.Fragment key={review._id || index}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Rating value={review.rating} size="small" readOnly />
                        <Typography variant="caption" color="text.secondary">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    }
                    secondary={review.comment || 'No comment'}
                  />
                </ListItem>
                {index < recipe.reviews.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        ) : (
          <Typography color="text.secondary">No reviews yet. Be the first to review!</Typography>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Add Your Review
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box>
            <Typography component="legend">Rating</Typography>
            <Rating
              value={rating}
              onChange={(_, newValue) => setRating(newValue || 0)}
              size="large"
            />
          </Box>
          <TextField
            label="Comment (optional)"
            multiline
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            fullWidth
          />
          <Button
            variant="contained"
            onClick={handleSubmitReview}
            disabled={rating === 0}
            sx={{ alignSelf: 'flex-start' }}
          >
            Submit Review
          </Button>
        </Box>
      </Paper>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Recipe?</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this recipe? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RecipeDetail;
