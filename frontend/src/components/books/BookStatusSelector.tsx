import React from 'react';
import { Bookmark, BookOpen, Check, ChevronDown, Plus, Trash2 } from 'lucide-react';
import { ReadingStatus } from '@/types/models';
import { READING_STATUS_LABELS } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { Dropdown } from '@/components/common/Dropdown';
import { cn } from '@/utils/formatters';

interface BookStatusSelectorProps {
  bookId: string;
  compact?: boolean;
  className?: string;
}

export const BookStatusSelector: React.FC<BookStatusSelectorProps> = ({
  bookId,
  compact = false,
  className,
}) => {
  const { getLibraryEntry, setBookStatus, removeBookFromLibrary } = useBoook();
  const entry = getLibraryEntry(bookId);

  const options: Array<{
    value: ReadingStatus | 'remove';
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      value: 'want_to_read',
      label: READING_STATUS_LABELS.want_to_read,
      icon: <Bookmark className="w-4 h-4 text-[var(--color-accent)]" />,
    },
    {
      value: 'currently_reading',
      label: READING_STATUS_LABELS.currently_reading,
      icon: <BookOpen className="w-4 h-4 text-[var(--color-info)]" />,
    },
    {
      value: 'read',
      label: READING_STATUS_LABELS.read,
      icon: <Check className="w-4 h-4 text-[var(--color-success)]" />,
    },
    ...(entry
      ? [
          {
            value: 'remove' as const,
            label: 'Remove from Library',
            icon: <Trash2 className="w-4 h-4 text-[var(--color-danger)]" />,
          },
        ]
      : []),
  ];

  const handleSelect = (val: ReadingStatus | 'remove') => {
    if (val === 'remove') {
      removeBookFromLibrary(bookId);
    } else {
      setBookStatus(bookId, val);
    }
  };

  return (
    <Dropdown
      value={entry?.status}
      options={options}
      onChange={handleSelect}
      className={className}
      trigger={
        <button
          type="button"
          className={cn(
            'inline-flex items-center justify-center gap-2 font-medium transition-colors cursor-pointer border',
            compact ? 'h-8 px-3 text-xs rounded-[var(--radius-sm)]' : 'h-10 px-4 text-sm rounded-[var(--radius-md)]',
            entry
              ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)] border-[var(--color-accent-border)] hover:bg-[#ebd9db]'
              : 'bg-[var(--color-accent)] text-[var(--color-text-inverse)] border-transparent hover:bg-[var(--color-accent-hover)]'
          )}
        >
          {entry ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{READING_STATUS_LABELS[entry.status]}</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span>Add to Library</span>
            </>
          )}
          <ChevronDown className="w-3.5 h-3.5 opacity-80 shrink-0" />
        </button>
      }
    />
  );
};
