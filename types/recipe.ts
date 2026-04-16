import type { CommentResponse, PageResponse } from './common';

export interface RecipeIngredient {
  ingredient: string;
  description: string;
  image: string;
}

export interface RecipeSummary {
  id: number;
  name: string;
  description: string;
  difficulty: number;
  image?: string;
  createdAt: string;
  updatedAt: string;
  likesCount: number;
  commentsCount: number;
  favoritesCount: number;
  viewsCount: number;
}

export interface RecipeDetailResponse extends RecipeSummary {
  recipeIngredients: RecipeIngredient[];
  prepare: string[];
  likedByMe: boolean | null;
  favoritedByMe: boolean | null;
  comments: PageResponse<CommentResponse>;
}

export type RecipeSortProperty =
  | 'id'
  | 'name'
  | 'difficulty'
  | 'createdAt'
  | 'updatedAt';

export type SortDir = 'asc' | 'desc';

export type RecipeSort = `${RecipeSortProperty},${SortDir}`;

export interface RecipeSearchParams {
  id?: number;
  q?: string;
  difficulty?: number;
  page?: number;
  size?: number;
  sort?: RecipeSort;
}

export type { PageResponse } from './common';
