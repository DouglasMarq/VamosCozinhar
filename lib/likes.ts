import { serverApi } from '@/lib/api-server';
import type { LikeStatusResponse } from '@/types/common';

export async function fetchLikeStatus(
  recipeId: string | number
): Promise<LikeStatusResponse> {
  const res = await serverApi.get(`/recipes/${recipeId}/like`, {
    cache: 'no-store',
    auth: true,
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch like status: ${res.status}`);
  }

  return res.json();
}
