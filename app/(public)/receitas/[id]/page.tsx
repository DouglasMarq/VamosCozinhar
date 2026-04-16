import { notFound } from 'next/navigation';
import { fetchRecipe } from '@/lib/recipes-server';
import { fetchCurrentUser } from '@/app/actions/auth';
import RecipeDetail from '@/app/components/recipes/recipeDetail';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function RecipePage({ params }: Props) {
  const { id } = await params;

  try {
    const [recipe, user] = await Promise.all([
      fetchRecipe(id),
      fetchCurrentUser(),
    ]);
    return (
      <RecipeDetail
        recipe={recipe}
        isAuthenticated={user !== null}
        currentUserId={user?.id ?? null}
      />
    );
  } catch {
    notFound();
  }
}
