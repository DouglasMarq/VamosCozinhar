'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken, serverApi } from '@/lib/api-server';
import type { LikeStatusResponse } from '@/types/common';

type LikeResult =
  | { success: true; status: LikeStatusResponse }
  | { success: false; error: string };

export async function likeRecipe(recipeId: number): Promise<LikeResult> {
  if (!(await getAccessToken())) {
    return { success: false, error: 'Faça login para curtir.' };
  }

  try {
    const res = await serverApi.post(`/recipes/${recipeId}/like`, undefined, {
      auth: true,
    });

    if (!res.ok) {
      return { success: false, error: 'Falha ao curtir.' };
    }

    const status: LikeStatusResponse = await res.json();
    revalidatePath(`/receitas/${recipeId}`);
    return { success: true, status };
  } catch {
    return { success: false, error: 'Ocorreu um erro inesperado' };
  }
}

export async function unlikeRecipe(recipeId: number): Promise<LikeResult> {
  if (!(await getAccessToken())) {
    return { success: false, error: 'Faça login.' };
  }

  try {
    const res = await serverApi.delete(`/recipes/${recipeId}/like`, {
      auth: true,
    });

    if (!res.ok) {
      return { success: false, error: 'Falha ao remover curtida.' };
    }

    const status: LikeStatusResponse = await res.json();
    revalidatePath(`/receitas/${recipeId}`);
    return { success: true, status };
  } catch {
    return { success: false, error: 'Ocorreu um erro inesperado' };
  }
}
