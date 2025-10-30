import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Alert,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { useAppDispatch } from '../hooks/redux';
import { createRecipe } from '../features/recipeSlice';
import { Ingredient } from '../types/recipe';

const CreateRecipe: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState('');
  const [cookingTime, setCookingTime] = useState('');
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [ingredientName, setIngredientName] = useState('');
  const [ingredientQuantity, setIngredientQuantity] = useState('');
  const [instructions, setInstructions] = useState<string[]>([]);
  const [currentInstruction, setCurrentInstruction] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const addIngredient = () => {
    if (ingredientName && ingredientQuantity) {
      setIngredients([...ingredients, { name: ingredientName, quantity: ingredientQuantity }]);
      setIngredientName('');
      setIngredientQuantity('');
    }
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const addInstruction = () => {
    if (currentInstruction.trim()) {
      setInstructions([...instructions, currentInstruction.trim()]);
      setCurrentInstruction('');
    }
  };

  const removeInstruction = (index: number) => {
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    if (!cookingTime || parseInt(cookingTime) <= 0) {
      setError('Valid cooking time is required');
      return;
    }
    if (ingredients.length === 0) {
      setError('At least one ingredient is required');
      return;
    }
    if (instructions.length === 0) {
      setError('At least one instruction is required');
      return;
    }

    setLoading(true);
    try {
      await dispatch(
        createRecipe({
          title: title.trim(),
          cookingTime: parseInt(cookingTime),
          ingredients,
          instructions,
        })
      ).unwrap();

      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to create recipe');
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate('/')} sx={{ mr: 2 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" component="h1">
          Create New Recipe
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Basic Info */}
            <TextField
              label="Recipe Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              required
              placeholder="e.g., Chocolate Chip Cookies"
            />

            <TextField
              label="Cooking Time (minutes)"
              type="number"
              value={cookingTime}
              onChange={(e) => setCookingTime(e.target.value)}
              fullWidth
              required
              inputProps={{ min: 1 }}
            />

            {/* Ingredients Section */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Ingredients
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <TextField
                  label="Ingredient"
                  value={ingredientName}
                  onChange={(e) => setIngredientName(e.target.value)}
                  placeholder="e.g., Flour"
                  sx={{ flex: 2 }}
                />
                <TextField
                  label="Quantity"
                  value={ingredientQuantity}
                  onChange={(e) => setIngredientQuantity(e.target.value)}
                  placeholder="e.g., 200g"
                  sx={{ flex: 1 }}
                />
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={addIngredient}
                  disabled={!ingredientName || !ingredientQuantity}
                >
                  Add
                </Button>
              </Box>

              {ingredients.length > 0 && (
                <List>
                  {ingredients.map((ingredient, index) => (
                    <ListItem
                      key={index}
                      secondaryAction={
                        <IconButton edge="end" onClick={() => removeIngredient(index)}>
                          <DeleteIcon />
                        </IconButton>
                      }
                    >
                      <ListItemText
                        primary={`${ingredient.quantity} ${ingredient.name}`}
                        primaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </Box>

            {/* Instructions Section */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Instructions
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <TextField
                  label={`Step ${instructions.length + 1}`}
                  value={currentInstruction}
                  onChange={(e) => setCurrentInstruction(e.target.value)}
                  fullWidth
                  placeholder="Describe this step..."
                  multiline
                  rows={2}
                />
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={addInstruction}
                  disabled={!currentInstruction.trim()}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Add
                </Button>
              </Box>

              {instructions.length > 0 && (
                <List>
                  {instructions.map((instruction, index) => (
                    <ListItem
                      key={index}
                      secondaryAction={
                        <IconButton edge="end" onClick={() => removeInstruction(index)}>
                          <DeleteIcon />
                        </IconButton>
                      }
                    >
                      <ListItemText
                        primary={`${index + 1}. ${instruction}`}
                        primaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </Box>

            {/* Submit Button */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button variant="outlined" onClick={() => navigate('/')}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={loading}>
                {loading ? 'Creating...' : 'Create Recipe'}
              </Button>
            </Box>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default CreateRecipe;
