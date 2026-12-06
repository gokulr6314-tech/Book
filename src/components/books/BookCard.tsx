import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users } from 'lucide-react';
import { Book } from '@/types/models';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { formatCompactNumber } from '@/utils/formatters';
import { BookCover } from './BookCover';
import { BookRating } from './BookRating';
import { BookStatusSelector } from './BookStatusSelector';

interface BookCardProps {
  book: Book;
  showStatusAction?: boolean;
  variant?: 'vertical' | 'horizontal';
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  showStatusAction = true,
  variant = 'vertical',
}) => {
  const { getLibraryEntry, toggleBookFavourite } = useBoook();
  const entry = getLibraryEntry(book.id);

  if (variant === 'horizontal') {
    return (
      <article className="editorial-card p-4 flex gap-4 items-start hover:border-[var(--color-border-strong)] transition-colors">
        <Link to={ROUTES.bookDetails(book.id)} className="group shrink-0">
          <BookCover book={book} size="sm" interactive />
        </Link>
        <div className="flex-1 min-w-0">
          <Link
            to={ROUTES.bookDetails(book.id)}
            className="font-editorial text-xl font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors line-clamp-1"
          >
            {book.title}
          </Link>
          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{book.author}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <BookRating rating={book.averageRating} count={book.ratingCount} />
            <span className="text-xs text-[var(--color-text-secondary)] inline-flex items-center gap-1">
              <Users className="w-3 h-3" />
              {formatCompactNumber(book.readersCount)} readers
            </span>
          </div>
          {showStatusAction && (
            <div className="mt-3 flex items-center gap-2">
              <BookStatusSelector bookId={book.id} compact />
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Link to={ROUTES.bookDetails(book.id)} className="block">
          <BookCover book={book} size="md" className="w-full" interactive />
        </Link>
        {book.trendingRank && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#252525]/85 text-[#FAF8F3] backdrop-blur-sm">
            #{book.trendingRank}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleBookFavourite(book.id)}
          aria-label={entry?.isFavourite ? 'Remove from favourites' : 'Mark as favourite'}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[var(--color-bg-elevated)]/90 backdrop-blur-sm border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              entry?.isFavourite
                ? 'fill-[var(--color-accent)] text-[var(--color-accent)]'
                : ''
            }`}
          />
        </button>
      </div>

      <div className="mt-3 flex-1 flex flex-col">
        <Link
          to={ROUTES.bookDetails(book.id)}
          className="font-editorial text-lg font-semibold leading-snug text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors line-clamp-2"
        >
          {book.title}
        </Link>
        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 line-clamp-1">
          {book.author}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <BookRating rating={book.averageRating} />
          <span className="text-[11px] text-[var(--color-text-tertiary)]">
            {book.publishedYear}
          </span>
        </div>
        {showStatusAction && (
          <div className="mt-3 pt-1">
            <BookStatusSelector bookId={book.id} compact className="w-full" />
          </div>
        )}
      </div>
    </article>
  );
};
