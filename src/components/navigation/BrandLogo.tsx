import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { cn } from '@/utils/formatters';

interface BrandLogoProps {
  to?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  to = ROUTES.LANDING,
  size = 'md',
  className,
}) => {
  const sizeClass =
    size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-xl' : 'text-2xl';

  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center gap-2.5 group select-none',
        className
      )}
    >
      <span className="w-8 h-8 rounded-[6px] bg-[var(--color-accent)] text-[var(--color-text-inverse)] flex items-center justify-center shadow-[var(--shadow-xs)] transition-transform group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M9 7h6" />
          <path d="M9 11h4" />
        </svg>
      </span>
      <span
        className={cn(
          'font-editorial font-bold tracking-[0.06em] text-[var(--color-text-primary)]',
          sizeClass
        )}
      >
        BOOOK
      </span>
    </Link>
  );
};
