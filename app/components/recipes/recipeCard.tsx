import Link from 'next/link';
import Image from 'next/image';
import {
  CommentOutlined,
  EyeOutlined,
  HeartOutlined,
  StarOutlined,
} from '@ant-design/icons';
import arrozImage from '@/public/images/arrozBranco.png';
import DifficultyStars from './difficultyStars';
import type { RecipeSummary } from '@/types/recipe';

interface Props {
  recipe: RecipeSummary;
}

export default function RecipeCard({ recipe }: Props) {
  return (
    <Link
      href={`/receitas/${recipe.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition hover:border-amber-500 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <Image
          alt={recipe.name}
          src={recipe.image || arrozImage}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-sm px-2 py-0.5 text-white">
          <DifficultyStars value={recipe.difficulty} size={11} />
        </span>
      </div>
      <div className="flex flex-col gap-1.5 p-4">
        <h3 className="line-clamp-1 font-semibold leading-tight">
          {recipe.name}
        </h3>
        <p className="line-clamp-2 text-sm text-neutral-500 dark:text-neutral-400 leading-snug">
          {recipe.description}
        </p>
        <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1">
            <HeartOutlined /> {recipe.likesCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <StarOutlined /> {recipe.favoritesCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <CommentOutlined /> {recipe.commentsCount}
          </span>
          <span className="ml-auto inline-flex items-center gap-1">
            <EyeOutlined /> {recipe.viewsCount}
          </span>
        </div>
      </div>
    </Link>
  );
}
