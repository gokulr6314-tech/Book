import React from 'react';
import { Lock, Globe, BookMarked, Trash2 } from 'lucide-react';
import { Collection } from '@/types/models';
import { useBoook } from '@/store/BoookContext';
import { BookCover } from '@/components/books/BookCover';

interface CollectionCardProps {
  collection: Collection;
  onOpen?: (collection: Collection) => void;
  onDelete?: (collectionId: string) => void;
  editable?: boolean;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({
  collection,
  onOpen,
  onDelete,
  editable = false,
}) => {
  const { getBookById } = useBoook();
  const previewBooks = collection.bookIds
    .map((id) => getBookById(id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
    .slice(0, 3);

  return (
    <article
      className="editorial-card p-5 flex flex-col justify-between gap-4 hover:border-[var(--color-border-strong)] transition-all group cursor-pointer"
      onClick={() => onOpen?.(collection)}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">
            {collection.isPublic ? (
              <>
                <Globe className="w-3 h-3" /> Public Shelf
              </>
            ) : (
              <>
                <Lock className="w-3 h-3" /> Private Shelf
              </>
            )}
          </div>
          {editable && onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(collection.id);
              }}
              aria-label={`Delete ${collection.title}`}
              className="p-1.5 rounded-full text-[var(--color-text-tertiary)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)] transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <h3 className="font-editorial text-2xl font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors mt-2">
          {collection.title}
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1 line-clamp-2 leading-relaxed">
          {collection.description || 'Curated personal shelf of books.'}
        </p>

        {/* Fanned book covers preview */}
        <div className="mt-4 flex items-center gap-2.5 min-h-[96px]">
          {previewBooks.length > 0 ? (
            previewBooks.map((book) => <BookCover key={book.id} book={book} size="sm" />)
          ) : (
            <div className="w-full h-24 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-dashed border-[var(--color-border-strong)] flex items-center justify-center text-xs text-[var(--color-text-secondary)] gap-2">
              <BookMarked className="w-4 h-4" />
              Empty shelf
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
        <span>{collection.bookIds.length} volumes</span>
        <span className="font-medium text-[var(--color-accent)]">Open shelf →</span>
      </div>
    </article>
  );
};
