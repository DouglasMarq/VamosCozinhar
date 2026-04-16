import { serverApi } from '@/lib/api-server';
import type { CommentResponse, PageResponse } from '@/types/common';

export async function fetchComments(
  recipeId: string | number,
  page = 0,
  size = 10
): Promise<PageResponse<CommentResponse>> {
  const sp = new URLSearchParams({ page: String(page), size: String(size) });
  const res = await serverApi.get(
    `/recipes/${recipeId}/comments?${sp.toString()}`,
    { cache: 'no-store', auth: true }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch comments: ${res.status}`);
  }

  return res.json();
}
