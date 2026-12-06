import React from 'react';
import { Heart, MessageSquarePlus, Share2, Users } from 'lucide-react';
import { Book } from '@/types/models';
import { useBoook } from '@/store/BoookContext';
import { formatCompactNumber } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { BookCover } from './BookCover';
import { BookRating } from './BookRating';
import { BookStatusSelector } from './BookStatusSelector';

interface BookDetailsHeaderProps {
  book: Book;
  onOpenReviewModal: () => void;
}

export const BookDetailsHeader: React.FC<BookDetailsHeaderProps> = ({
  book,
  onOpenReviewModal,
}) => {
  const { getLibraryEntry, rateBook, toggleBookFavourite, showToast } = useBoook();
  const entry = getLibraryEntry(book.id);

  const handleShare = () => {
    showToast({
      title: 'Book link copied',
      description: `${book.title} is ready to share.`,
      variant: 'info',
    });
  };

  return (
    <section className="editorial-card p-6 md:p-8 lg:p-10">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-10 items-center md:items-start">
        <BookCover book={book} size="xl" />

        <div className="flex-1 min-w-0 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
            {book.genres.map((genre) => (
              <span
                key={genre}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
              >
                {genre}
              </span>
            ))}
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--color-text-primary)] leading-tight">
            {book.title}
          </h1>
          {book.subtitle && (
            <p className="font-editorial italic text-lg sm:text-xl text-[var(--color-text-secondary)] mt-1">
              {book.subtitle}
            </p>
          )}
          <p className="text-base font-medium text-[var(--color-accent)] mt-2">
            by {book.author}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-5 py-3.5 border-y border-[var(--color-border)]">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                Community Rating
              </div>
              <BookRating rating={book.averageRating} count={book.ratingCount} size="md" />
            </div>

            <div className="h-8 w-px bg-[var(--color-border)] hidden sm:block" />

            <div>
              <div className="text-[11px] uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                Your Rating
              </div>
              <BookRating
                rating={entry?.rating ?? 0}
                interactive
                onRate={(val) => rateBook(book.id, val)}
                size="md"
                showNumeric={Boolean(entry?.rating)}
              />
            </div>

            <div className="h-8 w-px bg-[var(--color-border)] hidden sm:block" />

            <div className="text-left">
              <div className="text-[11px] uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                Readers
              </div>
              <span className="text-sm font-medium text-[var(--color-text-primary)] inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[var(--color-text-secondary)]" />
                {formatCompactNumber(book.readersCount)} shelving
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[var(--color-text-primary)]/90 leading-relaxed mt-5 max-w-2xl">
            {book.description}
          </p>

          {book.editorialNote && (
            <blockquote className="mt-4 pl-4 border-l-2 border-[var(--color-accent)] text-sm italic text-[var(--color-text-secondary)]">
              “{book.editorialNote}”
            </blockquote>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <BookStatusSelector bookId={book.id} />
            <Button
              variant="outline"
              onClick={onOpenReviewModal}
              leftIcon={<MessageSquarePlus className="w-4 h-4" />}
            >
              Write Review
            </Button>
            <Button
              variant={entry?.isFavourite ? 'secondary' : 'ghost'}
              onClick={() => toggleBookFavourite(book.id)}
              leftIcon={
                <Heart
                  className={`w-4 h-4 ${
                    entry?.isFavourite
                      ? 'fill-[var(--color-accent)] text-[var(--color-accent)]'
                      : ''
                  }`}
                />
              }
            >
              {entry?.isFavourite ? 'Favourited' : 'Favourite'}
            </Button>
            <Button
              variant="ghost"
              onClick={handleShare}
              aria-label="Share book"
              leftIcon={<Share2 className="w-4 h-4" />}
            >
              Share
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
