import { serverApi } from '@/lib/api-server';
import type { PageResponse } from '@/types/common';
import type { RecipeSummary } from '@/types/recipe';

export async function fetchMyFavorites(
  page = 0,
  size = 10
): Promise<PageResponse<RecipeSummary>> {
  const sp = new URLSearchParams({ page: String(page), size: String(size) });
  const res = await serverApi.get(`/users/me/favorites?${sp.toString()}`, {
    cache: 'no-store',
    auth: true,
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch favorites: ${res.status}`);
  }

  return res.json();
}
