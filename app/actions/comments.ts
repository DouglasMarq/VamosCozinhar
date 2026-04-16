'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken, serverApi } from '@/lib/api-server';
import type { CommentResponse } from '@/types/common';

type CommentResult =
  | { success: true; comment: CommentResponse }
  | { success: false; error: string };

type DeleteResult = { success: true } | { success: false; error: string };

export async function createComment(
  recipeId: number,
  content: string
): Promise<CommentResult> {
  if (!(await getAccessToken())) {
    return { success: false, error: 'Faça login para comentar.' };
  }

  try {
    const res = await serverApi.post(
      `/recipes/${recipeId}/comments`,
      { content },
      { auth: true }
    );

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { success: false, error: data.message || 'Falha ao comentar.' };
    }

    const comment: CommentResponse = await res.json();
    revalidatePath(`/receitas/${recipeId}`);
    return { success: true, comment };
  } catch {
    return { success: false, error: 'Ocorreu um erro inesperado' };
  }
}

export async function updateComment(
  commentId: number,
  content: string,
  recipeId?: number
): Promise<CommentResult> {
  if (!(await getAccessToken())) {
    return { success: false, error: 'Faça login para editar.' };
  }

  try {
    const res = await serverApi.patch(
      `/comments/${commentId}`,
      { content },
      { auth: true }
    );

    if (res.status === 403) {
      return { success: false, error: 'Você não pode editar este comentário.' };
    }

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { success: false, error: data.message || 'Falha ao editar.' };
    }

    const comment: CommentResponse = await res.json();
    if (recipeId) revalidatePath(`/receitas/${recipeId}`);
    return { success: true, comment };
  } catch {
    return { success: false, error: 'Ocorreu um erro inesperado' };
  }
}

export async function deleteComment(
  commentId: number,
  recipeId?: number
): Promise<DeleteResult> {
  if (!(await getAccessToken())) {
    return { success: false, error: 'Faça login.' };
  }

  try {
    const res = await serverApi.delete(`/comments/${commentId}`, {
      auth: true,
    });

    if (res.status === 403) {
      return {
        success: false,
        error: 'Você não pode excluir este comentário.',
      };
    }

    if (!res.ok && res.status !== 204) {
      return { success: false, error: 'Falha ao excluir.' };
    }

    if (recipeId) revalidatePath(`/receitas/${recipeId}`);
    return { success: true };
  } catch {
    return { success: false, error: 'Ocorreu um erro inesperado' };
  }
}
