import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/utils/formatters';

interface BookRatingProps {
  rating: number;
  count?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
  showNumeric?: boolean;
}

export const BookRating: React.FC<BookRatingProps> = ({
  rating,
  count,
  interactive = false,
  onRate,
  size = 'sm',
  showNumeric = true,
}) => {
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const displayRating = hoverRating ?? rating;

  const iconSize = size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div className="inline-flex items-center gap-1.5">
      <div
        className="inline-flex items-center gap-0.5"
        onMouseLeave={() => interactive && setHoverRating(null)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = displayRating >= star - 0.25;
          return (
            <button
              key={star}
              type="button"
              disabled={!interactive}
              onMouseEnter={() => interactive && setHoverRating(star)}
              onClick={() => interactive && onRate?.(star)}
              aria-label={`Rate ${star} out of 5 stars`}
              className={cn(
                'p-0 border-0 bg-transparent transition-transform',
                interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
              )}
            >
              <Star
                className={cn(
                  iconSize,
                  filled
                    ? 'fill-[var(--color-rating)] text-[var(--color-rating)]'
                    : 'fill-transparent text-[var(--color-rating-empty)]'
                )}
              />
            </button>
          );
        })}
      </div>
      {showNumeric && (
        <span className="text-xs font-medium text-[var(--color-text-primary)] tabular-nums">
          {rating.toFixed(1)}
        </span>
      )}
      {typeof count === 'number' && (
        <span className="text-xs text-[var(--color-text-secondary)] tabular-nums">
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
};
