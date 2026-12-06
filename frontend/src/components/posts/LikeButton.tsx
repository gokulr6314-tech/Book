import React from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/formatters';

interface LikeButtonProps {
  isLiked: boolean;
  count: number;
  onToggle: () => void;
  size?: 'sm' | 'md';
}

export const LikeButton: React.FC<LikeButtonProps> = ({
  isLiked,
  count,
  onToggle,
  size = 'md',
}) => {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      aria-label={isLiked ? 'Unlike post' : 'Like post'}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
        isLiked
          ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]'
          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]'
      )}
    >
      <Heart
        className={cn(
          size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4',
          isLiked ? 'fill-[var(--color-accent)] text-[var(--color-accent)]' : ''
        )}
      />
      <span className="tabular-nums">{count}</span>
    </motion.button>
  );
};
