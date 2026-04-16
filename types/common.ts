export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface CommentResponse {
  id: number;
  recipeId: number;
  userId: number;
  userName: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface LikeStatusResponse {
  liked: boolean | null;
  likesCount: number;
}

export interface FavoriteStatusResponse {
  favorited: boolean;
  favoritesCount: number;
}
