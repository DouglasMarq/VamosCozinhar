'use client';

import { AutoComplete, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import arrozImage from '@/public/images/arrozBranco.png';
import { searchRecipes } from '@/lib/recipes';
import { useDebouncedValue } from '@/lib/hooks/useDebouncedValue';
import type { RecipeSummary } from '@/types/recipe';

interface Option {
  value: string;
  label: React.ReactNode;
  recipeId: number;
}

const HIDDEN_PATHS = ['/login', '/register'];

export default function NavbarSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const hidden = HIDDEN_PATHS.some(
    p => pathname === p || pathname.startsWith(`${p}/`)
  );
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);
  const debounced = useDebouncedValue(value, 300);

  useEffect(() => {
    const q = debounced.trim();
    if (!q) {
      setOptions([]);
      setLoading(false);
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    searchRecipes(
      { q, size: 6, page: 0, sort: 'name,asc' },
      { signal: ctrl.signal }
    )
      .then(page => {
        setOptions(page.content.map(toOption));
      })
      .catch(err => {
        if (err?.name !== 'AbortError') setOptions([]);
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [debounced]);

  const notFound = useMemo(() => {
    if (loading) return 'Buscando…';
    if (debounced.trim() && options.length === 0) return 'Nada encontrado';
    return null;
  }, [loading, debounced, options.length]);

  function goToSearch(q: string) {
    const trimmed = q.trim();
    if (!trimmed) return;
    setOpen(false);
    router.push(`/busca?q=${encodeURIComponent(trimmed)}`);
  }

  if (hidden) return null;

  return (
    <AutoComplete
      value={value}
      options={options}
      open={open && (options.length > 0 || !!notFound)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onChange={v => setValue(v ?? '')}
      onSelect={(_, opt) => {
        setValue('');
        setOpen(false);
        router.push(`/receitas/${(opt as Option).recipeId}`);
      }}
      popupMatchSelectWidth={320}
      className="w-full"
      notFoundContent={notFound}
    >
      <Input
        allowClear
        prefix={<SearchOutlined />}
        placeholder="Buscar receitas…"
        onPressEnter={e =>
          goToSearch((e.target as HTMLInputElement).value ?? '')
        }
      />
    </AutoComplete>
  );
}

function toOption(r: RecipeSummary): Option {
  return {
    value: String(r.id),
    recipeId: r.id,
    label: (
      <div className="flex items-center gap-2 py-1">
        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded bg-neutral-100 dark:bg-neutral-800">
          <Image
            alt=""
            src={r.image || arrozImage}
            fill
            sizes="32px"
            className="object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium">{r.name}</span>
          <span className="truncate text-xs text-neutral-500">
            {r.description}
          </span>
        </div>
      </div>
    ),
  };
}
