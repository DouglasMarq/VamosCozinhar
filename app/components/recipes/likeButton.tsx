'use client';

import { useState, useTransition } from 'react';
import { Button, message } from 'antd';
import { HeartFilled, HeartOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { likeRecipe, unlikeRecipe } from '@/app/actions/likes';

interface Props {
  recipeId: number;
  initialLiked: boolean | null;
  initialCount: number;
  isAuthenticated: boolean;
}

export default function LikeButton({
  recipeId,
  initialLiked,
  initialCount,
  isAuthenticated,
}: Props) {
  const router = useRouter();
  const [liked, setLiked] = useState(!!initialLiked);
  const [count, setCount] = useState(initialCount);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!isAuthenticated) {
      message.info('Entre para curtir receitas.');
      router.push('/login');
      return;
    }

    const wasLiked = liked;
    setLiked(!wasLiked);
    setCount(c => c + (wasLiked ? -1 : 1));

    startTransition(async () => {
      const result = wasLiked
        ? await unlikeRecipe(recipeId)
        : await likeRecipe(recipeId);

      if (!result.success) {
        setLiked(wasLiked);
        setCount(c => c + (wasLiked ? 1 : -1));
        message.error(result.error);
        return;
      }

      setLiked(!!result.status.liked);
      setCount(result.status.likesCount);
    });
  }

  return (
    <Button
      type={liked ? 'primary' : 'default'}
      danger={liked}
      icon={liked ? <HeartFilled /> : <HeartOutlined />}
      onClick={handleClick}
      loading={isPending}
      aria-pressed={liked}
      aria-label={liked ? 'Descurtir' : 'Curtir'}
    >
      {count}
    </Button>
  );
}
