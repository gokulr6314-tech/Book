import React from 'react';
import { Book } from '@/types/models';
import { BookCard } from './BookCard';
import { BookCardSkeleton, EmptyState } from '@/components/common/Feedback';

interface BookGridProps {
  books: Book[];
  isLoading?: boolean;
  showStatusAction?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  onEmptyAction?: () => void;
  emptyActionLabel?: string;
  columns?: 2 | 3 | 4 | 5;
}

const GRID_COLS = {
  2: 'grid-cols-2 sm:grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
};

export const BookGrid: React.FC<BookGridProps> = ({
  books,
  isLoading = false,
  showStatusAction = true,
  emptyTitle = 'No books found',
  emptyDescription = 'Try adjusting your filters or explore the curated catalog.',
  onEmptyAction,
  emptyActionLabel,
  columns = 4,
}) => {
  if (isLoading) {
    return (
      <div className={`grid ${GRID_COLS[columns]} gap-5 md:gap-6`}>
        {Array.from({ length: columns * 2 }).map((_, idx) => (
          <BookCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
      />
    );
  }

  return (
    <div className={`grid ${GRID_COLS[columns]} gap-5 md:gap-6`}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} showStatusAction={showStatusAction} />
      ))}
    </div>
  );
};
