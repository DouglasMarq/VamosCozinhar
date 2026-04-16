'use client';

import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import DifficultyStars from '@/app/components/recipes/difficultyStars';
import { useDebouncedValue } from '@/lib/hooks/useDebouncedValue';

const CATEGORIES: { difficulty: number; label: string }[] = [
  { difficulty: 1, label: 'Muito fácil' },
  { difficulty: 2, label: 'Fácil' },
  { difficulty: 3, label: 'Médio' },
  { difficulty: 4, label: 'Difícil' },
  { difficulty: 5, label: 'Desafiador' },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const currentDifficulty = params.get('difficulty');
  const urlQ = params.get('q') ?? '';

  const [q, setQ] = useState(urlQ);
  const debounced = useDebouncedValue(q, 400);
  const lastSyncedQ = useRef(urlQ);

  useEffect(() => {
    setQ(urlQ);
    lastSyncedQ.current = urlQ;
  }, [pathname, urlQ]);

  useEffect(() => {
    if (pathname !== '/busca') return;
    if (debounced === lastSyncedQ.current) return;
    const sp = new URLSearchParams(params.toString());
    if (debounced) sp.set('q', debounced);
    else sp.delete('q');
    sp.delete('page');
    lastSyncedQ.current = debounced;
    router.replace(`/busca${sp.toString() ? `?${sp.toString()}` : ''}`);
  }, [debounced, pathname, params, router]);

  function submit() {
    const trimmed = q.trim();
    const sp = new URLSearchParams();
    if (trimmed) sp.set('q', trimmed);
    if (currentDifficulty) sp.set('difficulty', currentDifficulty);
    router.push(`/busca${sp.toString() ? `?${sp.toString()}` : ''}`);
  }

  const allActive = pathname === '/busca' && !currentDifficulty;

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="lg:sticky lg:top-20 flex flex-col gap-6">
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Buscar
          </h3>
          <Input
            allowClear
            prefix={<SearchOutlined />}
            placeholder="Nome ou descrição…"
            value={q}
            onChange={e => setQ(e.target.value)}
            onPressEnter={submit}
          />
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Dificuldade
          </h3>
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                href="/busca"
                className={linkClass(allActive)}
                aria-current={allActive ? 'page' : undefined}
              >
                Todas
              </Link>
            </li>
            {CATEGORIES.map(c => {
              const active = currentDifficulty === String(c.difficulty);
              return (
                <li key={c.difficulty}>
                  <Link
                    href={`/busca?difficulty=${c.difficulty}`}
                    className={linkClass(active)}
                    aria-current={active ? 'page' : undefined}
                  >
                    <DifficultyStars value={c.difficulty} size={11} />
                    <span>{c.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}

function linkClass(active: boolean) {
  return [
    'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors',
    'hover:bg-neutral-100 dark:hover:bg-neutral-800',
    active
      ? 'bg-neutral-100 dark:bg-neutral-800 font-medium text-amber-600 dark:text-amber-400'
      : 'text-neutral-700 dark:text-neutral-300',
  ].join(' ');
}
