import Image from 'next/image';
import Link from 'next/link';
import {
  CommentOutlined,
  EyeOutlined,
  HeartOutlined,
  StarOutlined,
} from '@ant-design/icons';
import arrozImage from '@/public/images/arrozBranco.png';
import DifficultyStars from './difficultyStars';
import GlossaryText from './glossaryText';
import LikeButton from './likeButton';
import FavoriteButton from './favoriteButton';
import CommentsSection from './commentsSection';
import type { RecipeDetailResponse } from '@/types/recipe';

interface Props {
  recipe: RecipeDetailResponse;
  isAuthenticated: boolean;
  currentUserId: number | null;
}

export default function RecipeDetail({
  recipe,
  isAuthenticated,
  currentUserId,
}: Props) {
  return (
    <article className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-neutral-600 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M12.79 5.23a.75.75 0 0 1 0 1.06L9.06 10l3.73 3.71a.75.75 0 1 1-1.06 1.06l-4.25-4.24a.75.75 0 0 1 0-1.06l4.25-4.24a.75.75 0 0 1 1.06 0Z"
            clipRule="evenodd"
          />
        </svg>
        Voltar
      </Link>

      <header className="mt-3 mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {recipe.name}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-600 dark:text-neutral-400">
          <span className="inline-flex items-center gap-1.5">
            <DifficultyStars value={recipe.difficulty} size={14} />
            <span>Dificuldade {recipe.difficulty}/5</span>
          </span>
          <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">
            •
          </span>
          <span>{recipe.recipeIngredients.length} ingredientes</span>
          <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">
            •
          </span>
          <span>{recipe.prepare.length} passos</span>
          <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">
            •
          </span>
          <span className="inline-flex items-center gap-1">
            <EyeOutlined /> {recipe.viewsCount}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <LikeButton
            recipeId={recipe.id}
            initialLiked={recipe.likedByMe}
            initialCount={recipe.likesCount}
            isAuthenticated={isAuthenticated}
          />
          <FavoriteButton
            recipeId={recipe.id}
            initialFavorited={recipe.favoritedByMe}
            initialCount={recipe.favoritesCount}
            isAuthenticated={isAuthenticated}
          />
          <span className="inline-flex items-center gap-1 px-2 text-sm text-neutral-500">
            <CommentOutlined /> {recipe.commentsCount}
          </span>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800 shadow-sm">
            <Image
              alt={recipe.name}
              src={recipe.image || arrozImage}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover"
            />
          </div>

          <p className="max-w-prose text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
            <GlossaryText text={recipe.description} />
          </p>

          <section>
            <header className="mb-4 flex items-baseline justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              <h2 className="text-xl font-semibold">Modo de preparo</h2>
              <span className="text-xs text-neutral-500">
                {recipe.prepare.length} passos
              </span>
            </header>
            <ol className="space-y-3">
              {recipe.prepare.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white text-sm font-semibold">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed text-neutral-800 dark:text-neutral-200">
                    <GlossaryText text={step} />
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <CommentsSection
            recipeId={recipe.id}
            initialComments={recipe.comments.content}
            initialTotal={recipe.comments.totalElements}
            isAuthenticated={isAuthenticated}
            currentUserId={currentUserId}
          />
        </div>

        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-20">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 overflow-hidden">
              <header className="flex items-baseline justify-between gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
                <h2 className="text-base font-semibold">Ingredientes</h2>
                <span className="text-xs text-neutral-500">
                  {recipe.recipeIngredients.length}
                </span>
              </header>
              <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto">
                {recipe.recipeIngredients.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 px-4 py-2.5">
                    <IngredientAvatar
                      src={item.image}
                      fallback={item.ingredient.charAt(0)}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-snug">
                        {item.ingredient}
                      </p>
                      {item.description && (
                        <p className="mt-0.5 text-xs text-neutral-500 leading-snug">
                          <GlossaryText text={item.description} />
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-neutral-200 dark:border-neutral-800 px-4 py-3 text-xs text-neutral-500">
              <span className="inline-flex items-center gap-1">
                <HeartOutlined /> {recipe.likesCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <StarOutlined /> {recipe.favoritesCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <CommentOutlined /> {recipe.commentsCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <EyeOutlined /> {recipe.viewsCount}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

function IngredientAvatar({
  src,
  fallback,
}: {
  src?: string;
  fallback: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={32}
        height={32}
        className="h-8 w-8 shrink-0 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800"
      />
    );
  }
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-sm font-semibold">
      {fallback.toUpperCase()}
    </div>
  );
}
