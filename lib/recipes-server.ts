import 'server-only';
import { serverApi } from '@/lib/api-server';
import type { RecipeDetailResponse, RecipeSummary } from '@/types/recipe';

export async function fetchRecipes(): Promise<RecipeSummary[]> {
  const res = await serverApi.get('/recipes', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch recipes: ${res.status}`);
  }
  return res.json();
}

export async function fetchRecipe(
  id: string | number
): Promise<RecipeDetailResponse> {
  const res = await serverApi.get(`/recipes/${id}`, {
    cache: 'no-store',
    auth: true,
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch recipe ${id}: ${res.status}`);
  }
  return res.json();
}
