import Link from 'next/link';
import RecipeCard from '@/app/components/recipes/recipeCard';
import SidebarLayout from '@/app/components/layout/sidebarLayout';
import BuscaPagination from '@/app/components/recipes/buscaPagination';
import { fetchMyFavorites } from '@/lib/favorites';

const PAGE_SIZE = 12;

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function pickString(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default async function FavoritosPage({ searchParams }: Props) {
  const sp = await searchParams;
  const pageRaw = Number(pickString(sp.page) ?? '0');
  const page = Number.isFinite(pageRaw) ? Math.max(0, Math.trunc(pageRaw)) : 0;

  let results: Awaited<ReturnType<typeof fetchMyFavorites>> | null = null;
  let error: string | null = null;
  try {
    results = await fetchMyFavorites(page, PAGE_SIZE);
  } catch {
    error = 'Não foi possível carregar seus favoritos.';
  }

  return (
    <SidebarLayout>
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Meus favoritos
        </h1>
        {results && (
          <p className="mt-1 text-sm text-neutral-500">
            {results.totalElements}{' '}
            {results.totalElements === 1 ? 'receita salva' : 'receitas salvas'}
          </p>
        )}
      </header>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {results && results.content.length === 0 && (
        <div className="py-20 text-center text-neutral-500">
          <p className="text-lg">Você ainda não favoritou nenhuma receita.</p>
          <p className="mt-1 text-sm">
            Explore receitas em{' '}
            <Link
              href="/"
              className="font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400"
            >
              início
            </Link>
            .
          </p>
        </div>
      )}

      {results && results.content.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {results.content.map(r => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
          <BuscaPagination
            page={results.page}
            pageSize={results.size || PAGE_SIZE}
            totalElements={results.totalElements}
            totalPages={results.totalPages}
          />
        </>
      )}
    </SidebarLayout>
  );
}
