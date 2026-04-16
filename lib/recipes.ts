import { api, type Locale } from '@/lib/api';
import type {
  PageResponse,
  RecipeSearchParams,
  RecipeSummary,
} from '@/types/recipe';

export async function searchRecipes(
  params: RecipeSearchParams = {},
  init?: { signal?: AbortSignal; language?: Locale }
): Promise<PageResponse<RecipeSummary>> {
  const sp = new URLSearchParams();
  if (params.id !== undefined) sp.set('id', String(params.id));
  if (params.q) sp.set('q', params.q);
  if (params.difficulty !== undefined)
    sp.set('difficulty', String(params.difficulty));
  if (params.page !== undefined) sp.set('page', String(params.page));
  if (params.size !== undefined) sp.set('size', String(params.size));
  if (params.sort) sp.set('sort', params.sort);

  const qs = sp.toString();
  const res = await api.get(`/recipes/search${qs ? `?${qs}` : ''}`, {
    cache: 'no-store',
    signal: init?.signal,
    language: init?.language,
  });

  if (!res.ok) {
    throw new Error(`Failed to search recipes: ${res.status}`);
  }

  return res.json();
}
