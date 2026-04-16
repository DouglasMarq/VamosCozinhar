import { fetchRecipes } from '@/lib/recipes-server';
import RecipeSection from '@/app/components/recipes/recipeSection';
import SidebarLayout from '@/app/components/layout/sidebarLayout';
import type { RecipeSummary } from '@/types/recipe';

const DIFFICULTY_LEVELS = [1, 2, 3, 4, 5];

export default async function Home() {
  let recipes: RecipeSummary[] = [];
  let error: string | null = null;

  try {
    recipes = await fetchRecipes();
  } catch {
    error =
      'Não foi possível carregar as receitas. Tente novamente mais tarde.';
  }

  const byDifficulty = new Map<number, RecipeSummary[]>();
  for (const r of recipes) {
    const list = byDifficulty.get(r.difficulty) ?? [];
    list.push(r);
    byDifficulty.set(r.difficulty, list);
  }

  return (
    <SidebarLayout>
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Vamos Cozinhar?
        </h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Receitas organizadas por dificuldade. Escolha e mãos à obra.
        </p>
      </header>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {!error && recipes.length === 0 && (
        <div className="py-20 text-center text-neutral-500">
          <p className="text-lg">Nenhuma receita por aqui ainda.</p>
          <p className="mt-1 text-sm">Volte em breve.</p>
        </div>
      )}

      {DIFFICULTY_LEVELS.map(level => (
        <RecipeSection
          key={level}
          difficulty={level}
          recipes={byDifficulty.get(level) ?? []}
        />
      ))}
    </SidebarLayout>
  );
}
