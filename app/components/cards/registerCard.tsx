'use client';

import Link from 'next/link';
import { Input, Form, Button } from 'antd';
import useRegister from '@/app/components/cards/hooks/useRegister';

export default function RegisterCard() {
  const { handleSubmit, isLoading } = useRegister();

  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 py-12 sm:py-16">
      <Link
        href="/login"
        className="mb-6 inline-flex w-fit items-center gap-1 text-sm text-neutral-500 hover:text-amber-600 dark:hover:text-amber-400"
      >
        <span aria-hidden>←</span> Voltar para login
      </Link>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Criar conta</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Rápido, simples e gratuito
        </p>
      </div>

      <Form onFinish={handleSubmit} layout="vertical" requiredMark={false}>
        <Form.Item
          name="name"
          label="Nome"
          rules={[{ required: true, message: 'Informe seu nome' }]}
        >
          <Input autoComplete="name" size="large" />
        </Form.Item>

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
          extra="Mínimo de 6 caracteres"
          rules={[
            { required: true, message: 'Informe sua senha' },
            { min: 6, message: 'Mínimo de 6 caracteres' },
          ]}
        >
          <Input.Password autoComplete="new-password" size="large" />
        </Form.Item>

        <Form.Item className="mb-2">
          <Button
            type="primary"
            htmlType="submit"
            loading={isLoading}
            block
            size="large"
          >
            Cadastrar
          </Button>
        </Form.Item>
      </Form>

      <p className="mt-2 text-center text-sm text-neutral-500">
        Já tem conta?{' '}
        <Link
          href="/login"
          className="font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
        >
          Entrar
        </Link>
      </p>
    </div>
  );
}
