import React from 'react';
import { cn } from '@/utils/formatters';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  actions,
  className,
}) => (
  <div
    className={cn(
      'flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8',
      className
    )}
  >
    <div>
      {eyebrow && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1">
          {eyebrow}
        </p>
      )}
      <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--color-text-primary)] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-1 max-w-2xl">
          {description}
        </p>
      )}
    </div>
    {actions && <div className="flex items-center gap-2.5 shrink-0">{actions}</div>}
  </div>
);
