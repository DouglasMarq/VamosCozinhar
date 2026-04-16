import { StarFilled, StarOutlined } from '@ant-design/icons';

interface Props {
  value: number;
  max?: number;
  size?: number;
}

export default function DifficultyStars({ value, max = 5, size = 14 }: Props) {
  return (
    <span
      className="inline-flex items-center gap-0.5 text-amber-500"
      aria-label={`Difficulty ${value} of ${max}`}
      style={{ fontSize: size }}
    >
      {Array.from({ length: max }).map((_, i) =>
        i < value ? (
          <StarFilled key={i} />
        ) : (
          <StarOutlined key={i} className="opacity-40" />
        )
      )}
    </span>
  );
}
