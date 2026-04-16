import { searchRecipes } from '@/lib/recipes';
import { getServerLocale } from '@/lib/api-server';
import RecipeCard from '@/app/components/recipes/recipeCard';
import SidebarLayout from '@/app/components/layout/sidebarLayout';
import BuscaPagination from '@/app/components/recipes/buscaPagination';
import type { RecipeSort, RecipeSortProperty, SortDir } from '@/types/recipe';

const PAGE_SIZE = 12;

const VALID_SORT: readonly RecipeSortProperty[] = [
  'id',
  'name',
  'difficulty',
  'createdAt',
  'updatedAt',
];

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function pickString(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

function parseIntOrUndef(v: string | undefined): number | undefined {
  if (!v) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : undefined;
}

function parseSort(raw: string | undefined): RecipeSort {
  const [propRaw, dirRaw] = (raw ?? '').split(',');
  const prop: RecipeSortProperty = (VALID_SORT as readonly string[]).includes(
    propRaw
  )
    ? (propRaw as RecipeSortProperty)
    : 'id';
  const dir: SortDir = dirRaw === 'asc' ? 'asc' : 'desc';
  return `${prop},${dir}`;
}

export default async function BuscaPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = pickString(sp.q)?.trim() || undefined;
  const difficulty = parseIntOrUndef(pickString(sp.difficulty));
  const page = Math.max(0, parseIntOrUndef(pickString(sp.page)) ?? 0);
  const sort = parseSort(pickString(sp.sort));

  let results: Awaited<ReturnType<typeof searchRecipes>> | null = null;
  let error: string | null = null;
  try {
    results = await searchRecipes(
      {
        q,
        difficulty,
        page,
        size: PAGE_SIZE,
        sort,
      },
      { language: await getServerLocale() }
    );
  } catch {
    error = 'Erro ao buscar. Tente novamente.';
  }

  const heading = buildHeading(q, difficulty);

  return (
    <SidebarLayout>
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {heading}
        </h1>
        {results && (
          <p className="mt-1 text-sm text-neutral-500">
            {results.totalElements}{' '}
            {results.totalElements === 1 ? 'resultado' : 'resultados'}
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
          <p className="text-lg">Nenhuma receita encontrada.</p>
          <p className="mt-1 text-sm">Tente outros termos ou categorias.</p>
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

const DIFFICULTY_LABELS: Record<number, string> = {
  1: 'Muito fácil',
  2: 'Fácil',
  3: 'Médio',
  4: 'Difícil',
  5: 'Desafiador',
};

function buildHeading(q: string | undefined, difficulty: number | undefined) {
  if (q && difficulty !== undefined) {
    return `“${q}” em ${DIFFICULTY_LABELS[difficulty] ?? `Nível ${difficulty}`}`;
  }
  if (q) return `Resultados para “${q}”`;
  if (difficulty !== undefined) {
    return `Categoria: ${DIFFICULTY_LABELS[difficulty] ?? `Nível ${difficulty}`}`;
  }
  return 'Buscar receitas';
}
