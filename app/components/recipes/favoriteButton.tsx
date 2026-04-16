'use client';

import { useState, useTransition } from 'react';
import { Button, message } from 'antd';
import { StarFilled, StarOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { favoriteRecipe, unfavoriteRecipe } from '@/app/actions/favorites';

interface Props {
  recipeId: number;
  initialFavorited: boolean | null;
  initialCount: number;
  isAuthenticated: boolean;
}

export default function FavoriteButton({
  recipeId,
  initialFavorited,
  initialCount,
  isAuthenticated,
}: Props) {
  const router = useRouter();
  const [favorited, setFavorited] = useState(!!initialFavorited);
  const [count, setCount] = useState(initialCount);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!isAuthenticated) {
      message.info('Entre para favoritar.');
      router.push('/login');
      return;
    }

    const wasFav = favorited;
    setFavorited(!wasFav);
    setCount(c => c + (wasFav ? -1 : 1));

    startTransition(async () => {
      const result = wasFav
        ? await unfavoriteRecipe(recipeId)
        : await favoriteRecipe(recipeId);

      if (!result.success) {
        setFavorited(wasFav);
        setCount(c => c + (wasFav ? 1 : -1));
        message.error(result.error);
        return;
      }

      setFavorited(result.status.favorited);
      setCount(result.status.favoritesCount);
    });
  }

  return (
    <Button
      type={favorited ? 'primary' : 'default'}
      icon={favorited ? <StarFilled /> : <StarOutlined />}
      onClick={handleClick}
      loading={isPending}
      aria-pressed={favorited}
      aria-label={favorited ? 'Remover dos favoritos' : 'Favoritar'}
    >
      {count}
    </Button>
  );
}
