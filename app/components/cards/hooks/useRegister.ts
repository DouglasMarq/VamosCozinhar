'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { message } from 'antd';
import { register } from '@/app/actions/register';

type RegisterValues = {
  name: string;
  email: string;
  password: string;
};

const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(values: RegisterValues) {
    setIsLoading(true);

    try {
      const result = await register(values);

      if (result.success) {
        message.success('Conta criada. Faça login para continuar.');
        router.push('/login');
      } else {
        message.error(result.error || 'Falha no cadastro');
      }
    } catch {
      message.error('Ocorreu um erro inesperado');
    }

    setIsLoading(false);
  }

  return { isLoading, handleSubmit };
};

export default useRegister;
