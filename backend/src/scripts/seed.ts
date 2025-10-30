import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Recipe } from '../models/Recipe';

dotenv.config();

const sampleRecipes = [
  {
    title: 'Classic Spaghetti Carbonara',
    cookingTime: 20,
    ingredients: [
      { name: 'Spaghetti', quantity: '400g' },
      { name: 'Eggs', quantity: '4 large' },
      { name: 'Pancetta', quantity: '200g' },
      { name: 'Parmesan cheese', quantity: '100g grated' },
      { name: 'Black pepper', quantity: 'to taste' },
    ],
    instructions: [
      'Cook spaghetti in salted boiling water according to package directions',
      'Meanwhile, dice pancetta and fry until crispy',
      'Beat eggs with grated parmesan and black pepper',
      'Drain pasta, reserving 1 cup of pasta water',
      'Mix hot pasta with pancetta and remove from heat',
      'Quickly stir in egg mixture, adding pasta water to create creamy sauce',
      'Serve immediately with extra parmesan',
    ],
    reviews: [
      { rating: 5, comment: 'Absolutely delicious! The creaminess is perfect.', createdAt: new Date() },
      { rating: 4, comment: 'Great recipe, but needs more pepper for my taste.', createdAt: new Date() },
    ],
    isCustom: false,
    isFavorite: false,
  },
  {
    title: 'Chicken Tikka Masala',
    cookingTime: 45,
    ingredients: [
      { name: 'Chicken breast', quantity: '600g cubed' },
      { name: 'Yogurt', quantity: '200ml' },
      { name: 'Tikka masala paste', quantity: '3 tbsp' },
      { name: 'Onion', quantity: '2 large, chopped' },
      { name: 'Tomatoes', quantity: '400g canned' },
      { name: 'Heavy cream', quantity: '150ml' },
      { name: 'Garlic', quantity: '4 cloves' },
      { name: 'Ginger', quantity: '1 inch piece' },
    ],
    instructions: [
      'Marinate chicken in yogurt and 2 tbsp tikka paste for 30 minutes',
      'Heat oil in a large pan and cook chicken until browned',
      'Remove chicken and set aside',
      'In same pan, sauté onions until soft',
      'Add garlic, ginger, and remaining tikka paste',
      'Add tomatoes and simmer for 10 minutes',
      'Stir in cream and return chicken to pan',
      'Simmer for 15 minutes until chicken is cooked through',
      'Serve with rice or naan bread',
    ],
    reviews: [
      { rating: 5, comment: 'Restaurant quality! My family loved it.', createdAt: new Date() },
    ],
    isCustom: false,
    isFavorite: true,
  },
  {
    title: 'Homemade Margherita Pizza',
    cookingTime: 25,
    ingredients: [
      { name: 'Pizza dough', quantity: '500g' },
      { name: 'Tomato sauce', quantity: '200ml' },
      { name: 'Fresh mozzarella', quantity: '250g' },
      { name: 'Fresh basil', quantity: 'handful' },
      { name: 'Olive oil', quantity: '2 tbsp' },
      { name: 'Salt', quantity: 'to taste' },
    ],
    instructions: [
      'Preheat oven to 250°C (480°F)',
      'Roll out pizza dough into a circle',
      'Spread tomato sauce evenly, leaving a border',
      'Tear mozzarella and distribute over sauce',
      'Drizzle with olive oil and sprinkle with salt',
      'Bake for 12-15 minutes until crust is golden',
      'Top with fresh basil leaves',
      'Slice and serve hot',
    ],
    reviews: [
      { rating: 4, comment: 'Simple and tasty. Could use more cheese!', createdAt: new Date() },
      { rating: 5, comment: 'Perfect pizza every time!', createdAt: new Date() },
      { rating: 4, comment: 'Great recipe. I added some oregano.', createdAt: new Date() },
    ],
    isCustom: false,
    isFavorite: true,
  },
  {
    title: 'Chocolate Chip Cookies',
    cookingTime: 15,
    ingredients: [
      { name: 'Butter', quantity: '200g softened' },
      { name: 'Brown sugar', quantity: '200g' },
      { name: 'White sugar', quantity: '100g' },
      { name: 'Eggs', quantity: '2' },
      { name: 'Vanilla extract', quantity: '2 tsp' },
      { name: 'All-purpose flour', quantity: '350g' },
      { name: 'Baking soda', quantity: '1 tsp' },
      { name: 'Salt', quantity: '1/2 tsp' },
      { name: 'Chocolate chips', quantity: '300g' },
    ],
    instructions: [
      'Preheat oven to 180°C (350°F)',
      'Cream together butter and both sugars',
      'Beat in eggs and vanilla',
      'Mix flour, baking soda, and salt in separate bowl',
      'Gradually stir dry ingredients into butter mixture',
      'Fold in chocolate chips',
      'Drop spoonfuls onto baking sheet',
      'Bake for 10-12 minutes until golden',
      'Cool on wire rack',
    ],
    reviews: [
      { rating: 5, comment: 'Best cookies ever! Crispy outside, chewy inside.', createdAt: new Date() },
    ],
    isCustom: false,
    isFavorite: false,
  },
  {
    title: 'Greek Salad',
    cookingTime: 10,
    ingredients: [
      { name: 'Tomatoes', quantity: '4 large, chopped' },
      { name: 'Cucumber', quantity: '1 large, diced' },
      { name: 'Red onion', quantity: '1 small, sliced' },
      { name: 'Feta cheese', quantity: '200g cubed' },
      { name: 'Kalamata olives', quantity: '100g' },
      { name: 'Olive oil', quantity: '4 tbsp' },
      { name: 'Lemon juice', quantity: '2 tbsp' },
      { name: 'Dried oregano', quantity: '1 tsp' },
    ],
    instructions: [
      'Chop tomatoes and cucumber into bite-sized pieces',
      'Thinly slice red onion',
      'Cube feta cheese',
      'Combine all vegetables in a large bowl',
      'Add olives and feta cheese',
      'Drizzle with olive oil and lemon juice',
      'Sprinkle with oregano and toss gently',
      'Serve immediately',
    ],
    reviews: [],
    isCustom: false,
    isFavorite: false,
  },
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ford-recipes';
    await mongoose.connect(mongoUri);

    console.log('Connected to MongoDB');

    // Clear existing recipes
    await Recipe.deleteMany({});
    console.log('Cleared existing recipes');

    // Insert sample recipes
    const recipes = await Recipe.insertMany(sampleRecipes);
    console.log(`✅ Seeded ${recipes.length} recipes successfully`);

    recipes.forEach((recipe) => {
      console.log(`   - ${recipe.title}`);
    });

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
