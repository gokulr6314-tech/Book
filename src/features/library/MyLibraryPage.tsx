import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderPlus, Heart, Plus, Search, Trash2 } from 'lucide-react';
import { LITERARY_GENRES, ROUTES } from '@/constants';
import { Collection, LibraryTab } from '@/types/models';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AppShell } from '@/components/layout/AppShell';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/common/Button';
import { Dropdown } from '@/components/common/Dropdown';
import { Input, Textarea } from '@/components/common/Input';
import { Modal } from '@/components/common/Modal';
import { EmptyState } from '@/components/common/Feedback';
import { LibraryTabs } from '@/components/library/LibraryTabs';
import { CollectionCard } from '@/components/library/CollectionCard';
import { ReadingStatusBadge } from '@/components/library/ReadingStatusBadge';
import { BookCover } from '@/components/books/BookCover';
import { BookRating } from '@/components/books/BookRating';
import { BookStatusSelector } from '@/components/books/BookStatusSelector';

type SortOption = 'recent' | 'title' | 'rating';

export const MyLibraryPage: React.FC = () => {
  useDocumentTitle('My Library');
  const {
    currentUser,
    books,
    libraryEntries,
    collections,
    getBookById,
    toggleBookFavourite,
    removeBookFromLibrary,
    updateReadingProgress,
    createCollection,
    toggleBookInCollection,
    deleteCollection,
    showToast,
  } = useBoook();

  const [activeTab, setActiveTab] = useState<LibraryTab>('all');
  const [searchText, setSearchText] = useState('');
  const [genreFilter, setGenreFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('recent');

  // Create collection modal
  const [createColOpen, setCreateColOpen] = useState(false);
  const [colTitle, setColTitle] = useState('');
  const [colDesc, setColDesc] = useState('');
  const [colPublic, setColPublic] = useState(true);
  const [colBookIds, setColBookIds] = useState<string[]>([]);
  const [colError, setColError] = useState('');

  // Inspect / edit collection modal
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const activeCollection: Collection | undefined = useMemo(
    () => collections.find((c) => c.id === activeCollectionId),
    [collections, activeCollectionId]
  );

  const userEntries = useMemo(
    () => libraryEntries.filter((e) => e.userId === currentUser.id),
    [libraryEntries, currentUser.id]
  );

  const userCollections = useMemo(
    () => collections.filter((c) => c.userId === currentUser.id),
    [collections, currentUser.id]
  );

  const tabs = useMemo(
    () => [
      { id: 'all' as LibraryTab, label: 'All Books', count: userEntries.length },
      {
        id: 'want_to_read' as LibraryTab,
        label: 'Want to Read',
        count: userEntries.filter((e) => e.status === 'want_to_read').length,
      },
      {
        id: 'currently_reading' as LibraryTab,
        label: 'Currently Reading',
        count: userEntries.filter((e) => e.status === 'currently_reading').length,
      },
      {
        id: 'read' as LibraryTab,
        label: 'Read',
        count: userEntries.filter((e) => e.status === 'read').length,
      },
      {
        id: 'favourites' as LibraryTab,
        label: 'Favourites',
        count: userEntries.filter((e) => e.isFavourite).length,
      },
      {
        id: 'collections' as LibraryTab,
        label: 'Custom Collections',
        count: userCollections.length,
      },
    ],
    [userEntries, userCollections.length]
  );

  const filteredBooks = useMemo(() => {
    const items = userEntries
      .filter((entry) => {
        if (activeTab === 'want_to_read') return entry.status === 'want_to_read';
        if (activeTab === 'currently_reading') return entry.status === 'currently_reading';
        if (activeTab === 'read') return entry.status === 'read';
        if (activeTab === 'favourites') return entry.isFavourite;
        return true;
      })
      .map((entry) => ({ entry, book: getBookById(entry.bookId) }))
      .filter((item): item is { entry: typeof item.entry; book: NonNullable<typeof item.book> } =>
        Boolean(item.book)
      )
      .filter(({ book }) => {
        const q = searchText.trim().toLowerCase();
        const matchesSearch =
          !q ||
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q);
        const matchesGenre =
          genreFilter === 'All' || book.genres.includes(genreFilter);
        return matchesSearch && matchesGenre;
      });

    items.sort((a, b) => {
      if (sortBy === 'title') return a.book.title.localeCompare(b.book.title);
      if (sortBy === 'rating')
        return (b.entry.rating ?? b.book.averageRating) - (a.entry.rating ?? a.book.averageRating);
      return new Date(b.entry.addedAt).getTime() - new Date(a.entry.addedAt).getTime();
    });

    return items;
  }, [userEntries, activeTab, getBookById, searchText, genreFilter, sortBy]);

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (colTitle.trim().length < 2) {
      setColError('Please give your collection a title.');
      return;
    }
    setColError('');
    createCollection({
      title: colTitle,
      description: colDesc,
      bookIds: colBookIds,
      isPublic: colPublic,
    });
    setColTitle('');
    setColDesc('');
    setColBookIds([]);
    setCreateColOpen(false);
    setActiveTab('collections');
  };

  return (
    <AppShell title="My Library" subtitle="Personal shelves, reading logs, and curated collections">
      <PageHeader
        eyebrow="Personal Archive"
        title="My Library"
        description="Organize your reading statuses, track page progress, and curate thematic collections."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCreateColOpen(true)}
              leftIcon={<FolderPlus className="w-4 h-4" />}
            >
              New Collection
            </Button>
            <Link to={ROUTES.EXPLORE}>
              <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>
                Add Books
              </Button>
            </Link>
          </>
        }
      />

      <LibraryTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'collections' ? (
        <div className="mt-6">
          {userCollections.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {userCollections.map((col) => (
                <CollectionCard
                  key={col.id}
                  collection={col}
                  editable
                  onOpen={(c) => setActiveCollectionId(c.id)}
                  onDelete={deleteCollection}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No custom collections yet"
              description="Group books by theme, mood, or season—like 'Architectural Fiction' or 'Summer Reads'."
              actionLabel="Create Collection"
              onAction={() => setCreateColOpen(true)}
            />
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Sorting & Filtering Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-[var(--color-text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Filter shelf by title or author..."
                className="w-full h-10 pl-10 pr-4 rounded-[var(--radius-md)] bg-[var(--color-bg-elevated)] border border-[var(--color-border-strong)] text-sm focus:outline-none focus:border-[var(--color-accent)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Dropdown
                value={genreFilter}
                onChange={setGenreFilter}
                options={[
                  { value: 'All', label: 'All Genres' },
                  ...LITERARY_GENRES.map((g) => ({ value: g, label: g })),
                ]}
              />
              <Dropdown<SortOption>
                value={sortBy}
                onChange={setSortBy}
                options={[
                  { value: 'recent', label: 'Sort: Recently Added' },
                  { value: 'title', label: 'Sort: Title (A–Z)' },
                  { value: 'rating', label: 'Sort: Highest Rated' },
                ]}
              />
            </div>
          </div>

          {/* Shelf Items */}
          {filteredBooks.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredBooks.map(({ entry, book }) => {
                const progress = entry.progressPages ?? 0;
                const pct = Math.min(100, Math.round((progress / book.pageCount) * 100));
                return (
                  <article
                    key={entry.id}
                    className="editorial-card p-4 sm:p-5 flex gap-4 items-start"
                  >
                    <Link to={ROUTES.bookDetails(book.id)} className="shrink-0 group">
                      <BookCover book={book} size="sm" interactive />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={ROUTES.bookDetails(book.id)}
                            className="font-editorial text-xl font-semibold hover:text-[var(--color-accent)] transition-colors line-clamp-1"
                          >
                            {book.title}
                          </Link>
                          <p className="text-xs text-[var(--color-text-secondary)]">
                            {book.author} · {book.pageCount} pp
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleBookFavourite(book.id)}
                            aria-label="Toggle favourite"
                            className="p-1.5 rounded-full hover:bg-[var(--color-bg-secondary)] cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                entry.isFavourite
                                  ? 'fill-[var(--color-accent)] text-[var(--color-accent)]'
                                  : 'text-[var(--color-text-tertiary)]'
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeBookFromLibrary(book.id)}
                            aria-label={`Remove ${book.title}`}
                            className="p-1.5 rounded-full text-[var(--color-text-tertiary)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                        <ReadingStatusBadge status={entry.status} />
                        {entry.rating ? (
                          <BookRating rating={entry.rating} />
                        ) : (
                          <span className="text-xs text-[var(--color-text-tertiary)]">
                            Unrated
                          </span>
                        )}
                      </div>

                      {entry.status === 'currently_reading' && (
                        <div className="mt-3 space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
                            <span>
                              Progress: {progress} / {book.pageCount} pp ({pct}%)
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const next = Math.min(book.pageCount, progress + 25);
                                updateReadingProgress(book.id, next);
                                showToast({
                                  title: 'Progress updated',
                                  description: `${book.title}: page ${next} of ${book.pageCount}`,
                                  variant: 'success',
                                });
                              }}
                              className="text-[var(--color-accent)] font-medium hover:underline cursor-pointer"
                            >
                              +25 pp
                            </button>
                          </div>
                          <div className="h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                            <div
                              className="h-full bg-[var(--color-accent)] rounded-full transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="mt-3.5">
                        <BookStatusSelector bookId={book.id} compact />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="No books on this shelf"
              description="Adjust your search filter or discover new editions in Explore to add here."
              actionLabel="Browse Explore"
              onAction={() => {
                setSearchText('');
                setGenreFilter('All');
              }}
            />
          )}
        </div>
      )}

      {/* Create Collection Modal */}
      <Modal
        isOpen={createColOpen}
        onClose={() => setCreateColOpen(false)}
        title="Create Custom Collection"
        subtitle="Curate a dedicated reading shelf around a theme or mood."
      >
        <form onSubmit={handleCreateCollection} className="space-y-4">
          <Input
            label="Collection Title"
            value={colTitle}
            onChange={(e) => setColTitle(e.target.value)}
            error={colError}
            placeholder="e.g., Mediterranean Essays & Travelogues"
          />
          <Textarea
            label="Description"
            value={colDesc}
            onChange={(e) => setColDesc(e.target.value)}
            placeholder="What unites the books on this shelf?"
          />

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2">
              Include Books ({colBookIds.length} selected)
            </span>
            <div className="max-h-44 overflow-y-auto border border-[var(--color-border)] rounded-[var(--radius-md)] divide-y divide-[var(--color-border)]">
              {books.map((book) => {
                const checked = colBookIds.includes(book.id);
                return (
                  <label
                    key={book.id}
                    className="flex items-center gap-3 px-3 py-2 text-sm hover:bg-[var(--color-bg-secondary)] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setColBookIds((prev) =>
                          checked ? prev.filter((id) => id !== book.id) : [...prev, book.id]
                        )
                      }
                      className="accent-[var(--color-accent)]"
                    />
                    <span className="font-medium truncate">{book.title}</span>
                    <span className="text-xs text-[var(--color-text-secondary)] ml-auto shrink-0">
                      {book.author}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={colPublic}
              onChange={(e) => setColPublic(e.target.checked)}
              className="accent-[var(--color-accent)]"
            />
            <span>Make this collection visible on my public profile</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="ghost" onClick={() => setCreateColOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Collection</Button>
          </div>
        </form>
      </Modal>

      {/* Collection Detail / Manage Books Modal */}
      <Modal
        isOpen={Boolean(activeCollection)}
        onClose={() => setActiveCollectionId(null)}
        title={activeCollection?.title}
        subtitle={activeCollection?.description}
        size="lg"
      >
        {activeCollection && (
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
              Toggle books in this collection
            </p>
            <div className="grid sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
              {books.map((book) => {
                const included = activeCollection.bookIds.includes(book.id);
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => toggleBookInCollection(activeCollection.id, book.id)}
                    className={`flex items-center gap-3 p-2.5 rounded-[var(--radius-md)] border text-left transition-colors cursor-pointer ${
                      included
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/50'
                        : 'border-[var(--color-border)] hover:bg-[var(--color-bg-secondary)]'
                    }`}
                  >
                    <BookCover book={book} size="xs" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold truncate">{book.title}</p>
                      <p className="text-xs text-[var(--color-text-secondary)] truncate">
                        {book.author}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[var(--color-accent)] shrink-0">
                      {included ? 'Added ✓' : '+ Add'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
};
