'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { serverApi } from '@/lib/api-server';
import type { LoginResponse, UserResponse } from '@/types/auth';

type LoginCredentials = {
  email: string;
  password: string;
};

export async function login(credentials: LoginCredentials) {
  try {
    const response = await serverApi.post('/auth/login', credentials);

    if (!response.ok) {
      if (response.status === 401) {
        return {
          success: false as const,
          error: 'E-mail ou senha inválidos.',
        };
      }
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false as const,
        error: errorData.message || 'Falha no login',
      };
    }

    const data: LoginResponse = await response.json();
    const cookieStore = await cookies();
    cookieStore.set('accessToken', data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: data.expiresInSeconds,
      path: '/',
      sameSite: 'strict',
    });

    return { success: true as const, user: data.user };
  } catch {
    return { success: false as const, error: 'Ocorreu um erro inesperado' };
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('accessToken');
  redirect('/login');
}

export async function getAuthStatus() {
  const cookieStore = await cookies();
  return { isAuthenticated: !!cookieStore.get('accessToken') };
}

export async function fetchCurrentUser(): Promise<UserResponse | null> {
  const cookieStore = await cookies();
  if (!cookieStore.get('accessToken')) return null;

  const res = await serverApi.get('/auth/me', {
    cache: 'no-store',
    auth: true,
  });

  if (!res.ok) return null;
  return res.json();
}
