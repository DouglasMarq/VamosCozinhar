'use client';

import Link from 'next/link';
import { Input, Form, Button } from 'antd';
import useLogin from '@/app/components/cards/hooks/useLogin';

export default function LoginCard() {
  const { handleSubmit, isLoading } = useLogin();

  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 py-12 sm:py-16">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Entrar</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Acesse sua conta para continuar
        </p>
      </div>

      <Form onFinish={handleSubmit} layout="vertical" requiredMark={false}>
        <Form.Item
          name="email"
          label="E-mail"
          rules={[
            { required: true, message: 'Informe seu e-mail' },
            { type: 'email', message: 'E-mail inválido' },
          ]}
        >
          <Input autoComplete="email" size="large" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Senha"
          rules={[{ required: true, message: 'Informe sua senha' }]}
        >
          <Input.Password autoComplete="current-password" size="large" />
        </Form.Item>

        <Form.Item className="mb-2">
          <Button
            type="primary"
            htmlType="submit"
            loading={isLoading}
            block
            size="large"
          >
            Entrar
          </Button>
        </Form.Item>
      </Form>

      <p className="mt-2 text-center text-sm text-neutral-500">
        Ainda não tem conta?{' '}
        <Link
          href="/register"
          className="font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
        >
          Cadastre-se
        </Link>
      </p>
    </div>
  );
}
