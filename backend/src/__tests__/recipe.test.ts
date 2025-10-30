import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server';
import { Recipe } from '../models/Recipe';

// Use test database
process.env.MONGODB_URI = 'mongodb://localhost:27017/ford-recipes-test';

describe('Recipe API', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI!);
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Recipe.deleteMany({});
  });

  describe('GET /api/recipes', () => {
    it('should return empty array when no recipes', async () => {
      const res = await request(app).get('/api/recipes');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toEqual([]);
      expect(res.body.count).toBe(0);
    });

    it('should return all recipes', async () => {
      const testRecipe = {
        title: 'Test Recipe',
        cookingTime: 30,
        ingredients: [{ name: 'Ingredient 1', quantity: '100g' }],
        instructions: ['Step 1', 'Step 2'],
      };

      await Recipe.create(testRecipe);

      const res = await request(app).get('/api/recipes');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(1);
      expect(res.body.data[0].title).toBe('Test Recipe');
    });

    it('should filter custom recipes', async () => {
      await Recipe.create({
        title: 'Custom Recipe',
        cookingTime: 20,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
        isCustom: true,
      });

      await Recipe.create({
        title: 'Non-Custom Recipe',
        cookingTime: 20,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
        isCustom: false,
      });

      const res = await request(app).get('/api/recipes?isCustom=true');

      expect(res.status).toBe(200);
      expect(res.body.count).toBe(1);
      expect(res.body.data[0].title).toBe('Custom Recipe');
    });
  });

  describe('POST /api/recipes', () => {
    it('should create a new recipe', async () => {
      const newRecipe = {
        title: 'New Test Recipe',
        cookingTime: 25,
        ingredients: [
          { name: 'Flour', quantity: '200g' },
          { name: 'Water', quantity: '100ml' },
        ],
        instructions: ['Mix ingredients', 'Cook'],
      };

      const res = await request(app).post('/api/recipes').send(newRecipe);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('New Test Recipe');
      expect(res.body.data.isCustom).toBe(true);
    });

    it('should return validation error for invalid recipe', async () => {
      const invalidRecipe = {
        title: 'A', // Too short
        cookingTime: -5, // Negative
      };

      const res = await request(app).post('/api/recipes').send(invalidRecipe);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/recipes/:id', () => {
    it('should return recipe by ID', async () => {
      const recipe = await Recipe.create({
        title: 'Test Recipe',
        cookingTime: 30,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
      });

      const res = await request(app).get(`/api/recipes/${recipe._id}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Test Recipe');
    });

    it('should return 404 for non-existent recipe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).get(`/api/recipes/${fakeId}`);

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/recipes/:id/favorite', () => {
    it('should toggle favorite status', async () => {
      const recipe = await Recipe.create({
        title: 'Test Recipe',
        cookingTime: 30,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
        isFavorite: false,
      });

      const res = await request(app).post(`/api/recipes/${recipe._id}/favorite`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.isFavorite).toBe(true);

      const res2 = await request(app).post(`/api/recipes/${recipe._id}/favorite`);

      expect(res2.body.data.isFavorite).toBe(false);
    });
  });

  describe('POST /api/recipes/:id/rate', () => {
    it('should add rating to recipe', async () => {
      const recipe = await Recipe.create({
        title: 'Test Recipe',
        cookingTime: 30,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
      });

      const res = await request(app)
        .post(`/api/recipes/${recipe._id}/rate`)
        .send({ rating: 5, comment: 'Excellent!' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.reviews).toHaveLength(1);
      expect(res.body.data.averageRating).toBe(5);
    });

    it('should reject invalid rating', async () => {
      const recipe = await Recipe.create({
        title: 'Test Recipe',
        cookingTime: 30,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
      });

      const res = await request(app)
        .post(`/api/recipes/${recipe._id}/rate`)
        .send({ rating: 6 });

      expect(res.status).toBe(400);
    });
  });

  describe('DELETE /api/recipes/:id', () => {
    it('should delete custom recipe', async () => {
      const recipe = await Recipe.create({
        title: 'Custom Recipe',
        cookingTime: 30,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
        isCustom: true,
      });

      const res = await request(app).delete(`/api/recipes/${recipe._id}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      const deletedRecipe = await Recipe.findById(recipe._id);
      expect(deletedRecipe).toBeNull();
    });

    it('should not delete non-custom recipe', async () => {
      const recipe = await Recipe.create({
        title: 'Non-Custom Recipe',
        cookingTime: 30,
        ingredients: [{ name: 'Test', quantity: '1' }],
        instructions: ['Test'],
        isCustom: false,
      });

      const res = await request(app).delete(`/api/recipes/${recipe._id}`);

      expect(res.status).toBe(403);
    });
  });
});
