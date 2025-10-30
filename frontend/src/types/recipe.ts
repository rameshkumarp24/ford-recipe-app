export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Review {
  _id?: string;
  rating: number;
  comment?: string;
  createdAt: Date;
}

export interface Recipe {
  _id: string;
  title: string;
  cookingTime: number;
  ingredients: Ingredient[];
  instructions: string[];
  reviews: Review[];
  averageRating: number;
  isFavorite: boolean;
  isCustom: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRecipeDto {
  title: string;
  cookingTime: number;
  ingredients: Ingredient[];
  instructions: string[];
}

export interface AddReviewDto {
  rating: number;
  comment?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  count?: number;
}
