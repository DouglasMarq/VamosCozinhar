import DifficultyStars from './difficultyStars';
import RecipeCard from './recipeCard';
import type { RecipeSummary } from '@/types/recipe';

interface Props {
  difficulty: number;
  recipes: RecipeSummary[];
}

const LABELS: Record<number, string> = {
  1: 'Muito fácil',
  2: 'Fácil',
  3: 'Médio',
  4: 'Difícil',
  5: 'Desafiador',
};

export default function RecipeSection({ difficulty, recipes }: Props) {
  if (recipes.length === 0) return null;

  return (
    <section className="mb-10">
      <header className="mb-4 flex items-center gap-3">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
          {LABELS[difficulty] ?? `Nível ${difficulty}`}
        </h2>
        <DifficultyStars value={difficulty} size={14} />
        <span className="ml-auto text-xs text-neutral-500">
          {recipes.length} {recipes.length === 1 ? 'receita' : 'receitas'}
        </span>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
}
