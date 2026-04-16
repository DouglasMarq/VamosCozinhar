'use server';

import { serverApi } from '@/lib/api-server';
import type { UserResponse } from '@/types/auth';

type RegisterCredentials = {
  name: string;
  email: string;
  password: string;
};

export async function register(credentials: RegisterCredentials) {
  try {
    const response = await serverApi.post('/auth/register', credentials);

    if (!response.ok) {
      if (response.status === 409) {
        return {
          success: false as const,
          error: 'E-mail já cadastrado.',
        };
      }
      if (response.status === 400) {
        const errorData = await response.json().catch(() => ({}));
        return {
          success: false as const,
          error: errorData.message || 'Dados inválidos.',
        };
      }
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false as const,
        error: errorData.message || 'Falha no cadastro',
      };
    }

    const user: UserResponse = await response.json();
    return { success: true as const, user };
  } catch {
    return { success: false as const, error: 'Ocorreu um erro inesperado' };
  }
}
