import Link from 'next/link';
import {
  LogoutOutlined,
  StarOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { logout } from '@/app/actions/auth';

export default function Dashboard() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Minha área
        </h1>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
          Gerencie suas receitas e sua conta.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 hover:border-amber-500 transition-colors"
        >
          <UnorderedListOutlined className="text-xl text-amber-500" />
          <div>
            <h2 className="text-sm font-semibold">Explorar receitas</h2>
            <p className="text-xs text-neutral-500">
              Ver todas por dificuldade.
            </p>
          </div>
        </Link>

        <Link
          href="/favoritos"
          className="flex items-center gap-3 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 hover:border-amber-500 transition-colors"
        >
          <StarOutlined className="text-xl text-amber-500" />
          <div>
            <h2 className="text-sm font-semibold">Meus favoritos</h2>
            <p className="text-xs text-neutral-500">
              Receitas que você salvou.
            </p>
          </div>
        </Link>

        <form action={logout} className="contents">
          <button
            type="submit"
            className="flex items-center gap-3 text-left rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 hover:border-red-500 transition-colors"
          >
            <LogoutOutlined className="text-xl text-red-500" />
            <div>
              <h2 className="text-sm font-semibold">Sair</h2>
              <p className="text-xs text-neutral-500">
                Encerrar sessão neste dispositivo.
              </p>
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
