export interface IIngredient {
  name: string;
  quantity: string;
}

export interface IReview {
  rating: number;
  comment?: string;
  createdAt: Date;
}

export interface IRecipe {
  _id?: string;
  title: string;
  cookingTime: number;
  ingredients: IIngredient[];
  instructions: string[];
  reviews: IReview[];
  averageRating: number;
  isFavorite: boolean;
  isCustom: boolean;
  createdAt: Date;
  updatedAt: Date;
}
