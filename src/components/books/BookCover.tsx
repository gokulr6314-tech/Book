import React, { useState } from 'react';
import { Book } from '@/types/models';
import { generateBookCoverSvg } from '@/utils/artwork';
import { cn } from '@/utils/formatters';

interface BookCoverProps {
  book: Book;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  interactive?: boolean;
}

const SIZE_CLASSES = {
  xs: 'w-11 aspect-[2/3] rounded-[3px]',
  sm: 'w-16 aspect-[2/3] rounded-[4px]',
  md: 'w-32 aspect-[2/3] rounded-[6px]',
  lg: 'w-44 aspect-[2/3] rounded-[8px]',
  xl: 'w-52 sm:w-60 aspect-[2/3] rounded-[10px]',
};

export const BookCover: React.FC<BookCoverProps> = ({
  book,
  size = 'md',
  className,
  interactive = false,
}) => {
  const [failed, setFailed] = useState(false);
  const fallbackUrl = generateBookCoverSvg(book.title, book.author, book.coverTheme, book.subtitle);
  const src = failed ? fallbackUrl : book.coverUrl || fallbackUrl;

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[var(--color-bg-secondary)] book-shadow shrink-0 border border-[var(--color-border)]',
        SIZE_CLASSES[size],
        interactive && 'transition-transform duration-300 group-hover:-translate-y-1',
        className
      )}
    >
      <img
        src={src}
        alt={`${book.title} by ${book.author}`}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover block"
        loading="lazy"
      />
      {/* Subtle spine highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/15 to-transparent pointer-events-none"
      />
    </div>
  );
};
