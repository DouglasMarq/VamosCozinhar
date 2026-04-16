'use client';

import Link from 'next/link';
import { Button } from 'antd';
import { UserOutlined, DashboardOutlined } from '@ant-design/icons';

export default function HeaderAuthLink({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  if (isAuthenticated) {
    return (
      <Link href="/dashboard">
        <Button type="text" icon={<DashboardOutlined />}>
          <span className="hidden sm:inline">Minha área</span>
        </Button>
      </Link>
    );
  }

  return (
    <Link href="/login">
      <Button type="text" icon={<UserOutlined />}>
        <span className="hidden sm:inline">Entrar</span>
      </Button>
    </Link>
  );
}
