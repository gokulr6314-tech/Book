import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Filter, Search as SearchIcon, Tag, UserCheck, Users } from 'lucide-react';
import { LITERARY_GENRES, ROUTES } from '@/constants';
import { SearchCategory } from '@/types/models';
import { useBoook } from '@/store/BoookContext';
import { mockCatalogService } from '@/services/mock/mockService';
import { useDebounce } from '@/hooks/useDebounce';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AppShell } from '@/components/layout/AppShell';
import { PageHeader } from '@/components/layout/PageHeader';
import { SearchBar } from '@/components/navigation/SearchBar';
import { Dropdown } from '@/components/common/Dropdown';
import { EmptyState } from '@/components/common/Feedback';
import { BookGrid } from '@/components/books/BookGrid';
import { BookCover } from '@/components/books/BookCover';
import { UserCard } from '@/components/users/UserCard';

const CATEGORIES: Array<{ id: SearchCategory; label: string; icon: React.ReactNode }> = [
  { id: 'all', label: 'All Results', icon: <SearchIcon className="w-3.5 h-3.5" /> },
  { id: 'books', label: 'Books', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { id: 'authors', label: 'Authors', icon: <UserCheck className="w-3.5 h-3.5" /> },
  { id: 'readers', label: 'Readers', icon: <Users className="w-3.5 h-3.5" /> },
  { id: 'genres', label: 'Genres', icon: <Tag className="w-3.5 h-3.5" /> },
];

export const SearchPage: React.FC = () => {
  useDocumentTitle('Search');
  const [searchParams, setSearchParams] = useSearchParams();
  const { books, users } = useBoook();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState<SearchCategory>('all');
  const [genreFilter, setGenreFilter] = useState<string>('All');
  const [minRating, setMinRating] = useState<string>('0');

  const debouncedQuery = useDebounce(query, 150);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  const results = useMemo(
    () =>
      mockCatalogService.searchAll(
        debouncedQuery,
        category,
        books,
        users,
        genreFilter,
        Number(minRating)
      ),
    [debouncedQuery, category, books, users, genreFilter, minRating]
  );

  const resetFilters = () => {
    handleQueryChange('');
    setCategory('all');
    setGenreFilter('All');
    setMinRating('0');
  };

  const hasAnyResults =
    results.books.length > 0 ||
    results.authors.length > 0 ||
    results.readers.length > 0 ||
    results.genres.length > 0;

  return (
    <AppShell title="Search" subtitle="Find canonical editions, authors, readers, and genres">
      <PageHeader
        eyebrow="Catalog & Community Search"
        title="Search BOOOK"
        description="Explore across central book identities, author bibliographies, reader profiles, and literary genres."
      />

      {/* Search & Filters Bar */}
      <section className="editorial-card p-5 mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1">
            <SearchBar
              value={query}
              onChange={handleQueryChange}
              navigateOnSubmit={false}
              placeholder="Search titles (e.g. Piranesi), authors (Calvino), or readers..."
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
            <Dropdown
              value={minRating}
              onChange={setMinRating}
              options={[
                { value: '0', label: 'Any Rating' },
                { value: '4.5', label: '4.5★ & up' },
                { value: '4', label: '4.0★ & up' },
              ]}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
          <span className="text-xs text-[var(--color-text-tertiary)] inline-flex items-center gap-1 mr-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--color-accent)] text-[var(--color-text-inverse)] border-[var(--color-accent)]'
                    : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {!hasAnyResults ? (
        <EmptyState
          title="No matches found"
          description={`Nothing in our catalog matched "${query || genreFilter}". Try clearing filters or searching by another author or genre.`}
          actionLabel="Reset Search & Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="space-y-10">
          {/* Books */}
          {(category === 'all' || category === 'books') && (
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-editorial text-2xl font-semibold">
                  Books ({results.books.length})
                </h3>
              </div>
              <BookGrid
                books={results.books}
                columns={4}
                emptyTitle="No books matched your filters"
                emptyDescription="Adjust the minimum rating or genre filter to broaden results."
                emptyActionLabel="Reset Filters"
                onEmptyAction={resetFilters}
              />
            </section>
          )}

          {/* Authors */}
          {(category === 'all' || category === 'authors') && results.authors.length > 0 && (
            <section>
              <h3 className="font-editorial text-2xl font-semibold mb-4">
                Authors ({results.authors.length})
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.authors.map((item) => (
                  <div key={item.author} className="editorial-card p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-editorial text-xl font-semibold">{item.author}</h4>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                          {item.books.length} {item.books.length === 1 ? 'edition' : 'editions'} · Avg{' '}
                          {item.avgRating.toFixed(1)}★
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
                      {item.books.map((book) => (
                        <Link
                          key={book.id}
                          to={ROUTES.bookDetails(book.id)}
                          className="shrink-0 group"
                          title={book.title}
                        >
                          <BookCover book={book} size="sm" interactive />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Readers */}
          {(category === 'all' || category === 'readers') && (
            <section>
              <h3 className="font-editorial text-2xl font-semibold mb-4">
                Readers ({results.readers.length})
              </h3>
              {results.readers.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {results.readers.map((reader) => (
                    <UserCard key={reader.id} user={reader} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No readers matched"
                  description="Try searching another name, username, or genre interest."
                />
              )}
            </section>
          )}

          {/* Genres */}
          {(category === 'all' || category === 'genres') && results.genres.length > 0 && (
            <section>
              <h3 className="font-editorial text-2xl font-semibold mb-4">
                Genres ({results.genres.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {results.genres.map((g) => (
                  <button
                    key={g.name}
                    type="button"
                    onClick={() => {
                      setGenreFilter(g.name);
                      setCategory('books');
                    }}
                    className="editorial-card p-4 text-left hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                  >
                    <p className="font-editorial text-xl font-semibold">{g.name}</p>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                      {g.count} {g.count === 1 ? 'book' : 'books'} in catalog
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </AppShell>
  );
};
