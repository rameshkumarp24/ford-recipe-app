import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { afterAll, afterEach, beforeAll } from 'vitest';

const API_URL = 'http://localhost:5000/api';

export const handlers = [
  http.get(`${API_URL}/recipes`, () => {
    return HttpResponse.json([
      {
        _id: '1',
        title: 'Test Recipe',
        cookingTime: 30,
        ingredients: ['Ingredient 1'],
        instructions: ['Step 1'],
        isCustom: false,
        isFavorite: false,
        reviews: [],
        averageRating: 4.5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]);
  }),
  http.post(`${API_URL}/recipes`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      _id: '2',
      ...body,
      isCustom: true,
      isFavorite: false,
      reviews: [],
      averageRating: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }),
];

export const server = setupServer(...handlers);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
