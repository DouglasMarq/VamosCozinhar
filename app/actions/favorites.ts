'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken, serverApi } from '@/lib/api-server';
import type { FavoriteStatusResponse } from '@/types/common';

type FavoriteResult =
  | { success: true; status: FavoriteStatusResponse }
  | { success: false; error: string };

export async function favoriteRecipe(
  recipeId: number
): Promise<FavoriteResult> {
  if (!(await getAccessToken())) {
    return { success: false, error: 'Faça login para favoritar.' };
  }

  try {
    const res = await serverApi.post(
      `/recipes/${recipeId}/favorite`,
      undefined,
      { auth: true }
    );

    if (!res.ok) {
      return { success: false, error: 'Falha ao favoritar.' };
    }

    const status: FavoriteStatusResponse = await res.json();
    revalidatePath(`/receitas/${recipeId}`);
    revalidatePath('/favoritos');
    return { success: true, status };
  } catch {
    return { success: false, error: 'Ocorreu um erro inesperado' };
  }
}

export async function unfavoriteRecipe(
  recipeId: number
): Promise<FavoriteResult> {
  if (!(await getAccessToken())) {
    return { success: false, error: 'Faça login.' };
  }

  try {
    const res = await serverApi.delete(`/recipes/${recipeId}/favorite`, {
      auth: true,
    });

    if (!res.ok) {
      return { success: false, error: 'Falha ao remover favorito.' };
    }

    const status: FavoriteStatusResponse = await res.json();
    revalidatePath(`/receitas/${recipeId}`);
    revalidatePath('/favoritos');
    return { success: true, status };
  } catch {
    return { success: false, error: 'Ocorreu um erro inesperado' };
  }
}
