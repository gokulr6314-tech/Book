import React from 'react';
import { ReadingStatus } from '@/types/models';
import { READING_STATUS_LABELS } from '@/constants';
import { cn } from '@/utils/formatters';

interface ReadingStatusBadgeProps {
  status: ReadingStatus;
  className?: string;
}

const STYLE_MAP: Record<ReadingStatus, string> = {
  want_to_read:
    'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)] border-[var(--color-accent-border)]',
  currently_reading:
    'bg-[var(--color-info-soft)] text-[var(--color-info)] border-[#C9D8E4]',
  read:
    'bg-[var(--color-success-soft)] text-[var(--color-success)] border-[#C3DBC9]',
};

export const ReadingStatusBadge: React.FC<ReadingStatusBadgeProps> = ({ status, className }) => (
  <span
    className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border',
      STYLE_MAP[status],
      className
    )}
  >
    {READING_STATUS_LABELS[status]}
  </span>
);
