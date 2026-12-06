import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, MessageSquareQuote, Sparkles, TrendingUp, Users } from 'lucide-react';
import { LITERARY_GENRES, ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AppShell } from '@/components/layout/AppShell';
import { PageHeader } from '@/components/layout/PageHeader';
import { BookGrid } from '@/components/books/BookGrid';
import { BookCover } from '@/components/books/BookCover';
import { BookRating } from '@/components/books/BookRating';
import { PostCard } from '@/components/posts/PostCard';
import { UserCard } from '@/components/users/UserCard';

export const ExplorePage: React.FC = () => {
  useDocumentTitle('Explore');
  const { books, posts, reviews, users, currentUser, getUserById, getBookById } = useBoook();

  const [selectedGenre, setSelectedGenre] = useState<string>('All');

  const trendingBooks = useMemo(
    () =>
      books
        .filter((b) => Boolean(b.trendingRank))
        .sort((a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99)),
    [books]
  );

  const popularBooks = useMemo(
    () => [...books].sort((a, b) => b.readersCount - a.readersCount).slice(0, 8),
    [books]
  );

  const genreFilteredBooks = useMemo(() => {
    if (selectedGenre === 'All') return popularBooks;
    return books.filter((b) => b.genres.includes(selectedGenre));
  }, [books, popularBooks, selectedGenre]);

  const popularPosts = useMemo(
    () =>
      [...posts]
        .filter((p) => !currentUser.blockedUserIds.includes(p.userId))
        .sort((a, b) => b.likesCount - a.likesCount)
        .slice(0, 2),
    [posts, currentUser.blockedUserIds]
  );

  const discoverReaders = useMemo(
    () =>
      users.filter(
        (u) =>
          u.id !== currentUser.id &&
          u.id !== 'user-spam-01' &&
          !currentUser.blockedUserIds.includes(u.id)
      ),
    [users, currentUser.id, currentUser.blockedUserIds]
  );

  return (
    <AppShell title="Explore" subtitle="Curated shelves, trending editions, and active readers">
      <PageHeader
        eyebrow="Editorial Discovery"
        title="Explore BOOOK"
        description="Browse what the reading community is shelving, annotating, and reviewing this week."
      />

      {/* Trending Books */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold inline-flex items-center gap-2">
            <Flame className="w-5 h-5 text-[var(--color-accent)]" />
            Trending Now
          </h3>
          <Link to={ROUTES.SEARCH} className="text-xs font-medium text-[var(--color-accent)] hover:underline">
            Advanced Search →
          </Link>
        </div>
        <BookGrid books={trendingBooks} columns={4} />
      </section>

      {/* Genre Collections */}
      <section className="mb-12 editorial-panel p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold inline-flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--color-accent)]" />
              Genre Collections
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Filter popular books across literary movements and subjects.
            </p>
          </div>
          {selectedGenre !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedGenre('All')}
              className="text-xs font-medium text-[var(--color-accent)] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Reset filter
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {['All', ...LITERARY_GENRES].map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--color-accent)] text-[var(--color-text-inverse)] border-[var(--color-accent)]'
                    : 'bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        <BookGrid
          books={genreFilteredBooks}
          columns={4}
          emptyTitle={`No titles in ${selectedGenre} yet`}
          emptyDescription="Try selecting another genre pill above or browse all popular books."
          emptyActionLabel="Show All Popular"
          onEmptyAction={() => setSelectedGenre('All')}
        />
      </section>

      {/* Recently Reviewed & Popular Posts */}
      <div className="grid lg:grid-cols-12 gap-8 mb-12">
        <section className="lg:col-span-5 space-y-4">
          <h3 className="font-editorial text-2xl font-semibold inline-flex items-center gap-2">
            <MessageSquareQuote className="w-5 h-5 text-[var(--color-accent)]" />
            Recently Reviewed
          </h3>
          <div className="space-y-3.5">
            {reviews.slice(0, 4).map((review) => {
              const reviewer = getUserById(review.userId);
              const book = getBookById(review.bookId);
              if (!reviewer || !book) return null;
              return (
                <article key={review.id} className="editorial-card p-4 flex gap-3.5">
                  <Link to={ROUTES.bookDetails(book.id)} className="shrink-0">
                    <BookCover book={book} size="xs" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={ROUTES.bookDetails(book.id)}
                        className="font-editorial text-lg font-semibold hover:text-[var(--color-accent)] truncate"
                      >
                        {book.title}
                      </Link>
                      <BookRating rating={review.rating} showNumeric={false} />
                    </div>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Reviewed by{' '}
                      <Link
                        to={ROUTES.publicProfile(reviewer.username)}
                        className="text-[var(--color-text-primary)] font-medium hover:underline"
                      >
                        {reviewer.name}
                      </Link>
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--color-text-primary)]/90 mt-1.5 line-clamp-2 leading-relaxed">
                      {review.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-7 space-y-4">
          <h3 className="font-editorial text-2xl font-semibold inline-flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[var(--color-accent)]" />
            Popular Page Posts
          </h3>
          <div className="space-y-5">
            {popularPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </div>

      {/* Discover Readers */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold inline-flex items-center gap-2">
            <Users className="w-5 h-5 text-[var(--color-accent)]" />
            Discover Readers
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {discoverReaders.map((reader) => (
            <UserCard key={reader.id} user={reader} />
          ))}
        </div>
      </section>
    </AppShell>
  );
};
