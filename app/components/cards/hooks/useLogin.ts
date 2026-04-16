'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { message } from 'antd';
import { login } from '@/app/actions/auth';

type LoginValues = { email: string; password: string };

const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(values: LoginValues) {
    setIsLoading(true);

    try {
      const result = await login(values);

      if (result.success) {
        router.push('/dashboard');
      } else {
        message.error(result.error || 'Falha no login');
      }
    } catch {
      message.error('Ocorreu um erro inesperado');
    }

    setIsLoading(false);
  }

  return { handleSubmit, isLoading };
};

export default useLogin;
