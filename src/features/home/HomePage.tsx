import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Flame, PenSquare, Sparkles, Star } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/Feedback';
import { PostCard } from '@/components/posts/PostCard';
import { BookCover } from '@/components/books/BookCover';
import { BookRating } from '@/components/books/BookRating';
import { UserCard } from '@/components/users/UserCard';

export const HomePage: React.FC = () => {
  useDocumentTitle('Home');
  const {
    currentUser,
    posts,
    books,
    users,
    reviews,
    follows,
    libraryEntries,
    getUserById,
    getBookById,
  } = useBoook();

  const [feedMode, setFeedMode] = useState<'following' | 'all'>('following');

  const followingIds = useMemo(
    () =>
      new Set(
        follows.filter((f) => f.followerId === currentUser.id).map((f) => f.followingId)
      ),
    [follows, currentUser.id]
  );

  const visiblePosts = useMemo(() => {
    const nonBlocked = posts.filter(
      (p) => !currentUser.blockedUserIds.includes(p.userId)
    );
    if (feedMode === 'following') {
      return nonBlocked.filter(
        (p) => p.userId === currentUser.id || followingIds.has(p.userId)
      );
    }
    return nonBlocked;
  }, [posts, feedMode, currentUser.id, currentUser.blockedUserIds, followingIds]);

  const currentlyReading = useMemo(
    () =>
      libraryEntries
        .filter((e) => e.userId === currentUser.id && e.status === 'currently_reading')
        .map((e) => ({ entry: e, book: getBookById(e.bookId) }))
        .filter((item): item is { entry: typeof item.entry; book: NonNullable<typeof item.book> } =>
          Boolean(item.book)
        ),
    [libraryEntries, currentUser.id, getBookById]
  );

  const recommendedBooks = useMemo(() => {
    const userGenres = new Set(currentUser.favouriteGenres);
    const inLib = new Set(
      libraryEntries.filter((e) => e.userId === currentUser.id).map((e) => e.bookId)
    );
    return books
      .filter((b) => !inLib.has(b.id))
      .sort((a, b) => {
        const aScore = a.genres.filter((g) => userGenres.has(g)).length;
        const bScore = b.genres.filter((g) => userGenres.has(g)).length;
        return bScore - aScore || b.averageRating - a.averageRating;
      })
      .slice(0, 4);
  }, [books, currentUser.favouriteGenres, currentUser.id, libraryEntries]);

  const trendingBooks = useMemo(
    () =>
      books
        .filter((b) => Boolean(b.trendingRank))
        .sort((a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99))
        .slice(0, 4),
    [books]
  );

  const suggestedReaders = useMemo(
    () =>
      users
        .filter(
          (u) =>
            u.id !== currentUser.id &&
            u.id !== 'user-spam-01' &&
            !currentUser.blockedUserIds.includes(u.id)
        )
        .slice(0, 4),
    [users, currentUser.id, currentUser.blockedUserIds]
  );

  const recentReviews = useMemo(() => reviews.slice(0, 3), [reviews]);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <AppShell
      title="Home"
      subtitle="Your reading circle, shelves, and latest margin notes"
    >
      {/* Personalized Greeting Banner */}
      <section className="editorial-panel p-6 sm:p-7 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
            {greeting}, {currentUser.name.split(' ')[0]}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--color-text-primary)] mt-1">
            What’s open on your desk today?
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1.5">
            {currentlyReading.length > 0
              ? `You’re currently reading ${currentlyReading.length} ${
                  currentlyReading.length === 1 ? 'volume' : 'volumes'
                } · ${currentUser.booksReadCount} of ${currentUser.yearlyReadingGoal} books read this year.`
              : `Start tracking your next book toward your ${currentUser.yearlyReadingGoal}-book reading goal.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link to={ROUTES.CREATE_POST}>
            <Button leftIcon={<PenSquare className="w-4 h-4" />}>Share a Book Page</Button>
          </Link>
          <Link to={ROUTES.LIBRARY}>
            <Button variant="outline" leftIcon={<BookOpen className="w-4 h-4" />}>
              My Library
            </Button>
          </Link>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Main Feed Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Feed Filter Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFeedMode('following')}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  feedMode === 'following'
                    ? 'bg-[var(--color-accent)] text-[var(--color-text-inverse)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]'
                }`}
              >
                Following Feed
              </button>
              <button
                type="button"
                onClick={() => setFeedMode('all')}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  feedMode === 'all'
                    ? 'bg-[var(--color-accent)] text-[var(--color-text-inverse)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]'
                }`}
              >
                All Community
              </button>
            </div>
            <span className="text-xs text-[var(--color-text-tertiary)]">
              {visiblePosts.length} {visiblePosts.length === 1 ? 'post' : 'posts'}
            </span>
          </div>

          {visiblePosts.length > 0 ? (
            <div className="space-y-6">
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Your following feed is quiet"
              description="Follow readers from the suggested list or switch to All Community to see recent shared pages."
              actionLabel="View All Community"
              onAction={() => setFeedMode('all')}
            />
          )}

          {/* Book Recommendations Strip */}
          <section className="pt-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--color-accent)]" />
                <h3 className="font-editorial text-2xl font-semibold">
                  Recommended for Your Taste
                </h3>
              </div>
              <Link
                to={ROUTES.EXPLORE}
                className="text-xs font-medium text-[var(--color-accent)] hover:underline inline-flex items-center gap-1"
              >
                Explore all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recommendedBooks.map((book) => (
                <Link
                  key={book.id}
                  to={ROUTES.bookDetails(book.id)}
                  className="group editorial-card p-3 hover:border-[var(--color-border-strong)] transition-colors"
                >
                  <BookCover book={book} size="md" className="w-full" interactive />
                  <p className="font-editorial text-base font-semibold mt-2.5 line-clamp-1 group-hover:text-[var(--color-accent)]">
                    {book.title}
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)] line-clamp-1">
                    {book.author}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Contextual Rail */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Currently Reading Widget */}
          {currentlyReading.length > 0 && (
            <section className="editorial-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-xl font-semibold">Currently Reading</h3>
                <Link
                  to={ROUTES.LIBRARY}
                  className="text-xs font-medium text-[var(--color-accent)] hover:underline"
                >
                  Update
                </Link>
              </div>
              <div className="space-y-3.5">
                {currentlyReading.map(({ entry, book }) => {
                  const pct = Math.min(
                    100,
                    Math.round(((entry.progressPages ?? 0) / book.pageCount) * 100)
                  );
                  return (
                    <Link
                      key={book.id}
                      to={ROUTES.bookDetails(book.id)}
                      className="flex items-center gap-3 group"
                    >
                      <BookCover book={book} size="xs" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate group-hover:text-[var(--color-accent)]">
                          {book.title}
                        </p>
                        <p className="text-xs text-[var(--color-text-secondary)] truncate">
                          {entry.progressPages ?? 0} / {book.pageCount} pp · {pct}%
                        </p>
                        <div className="h-1.5 rounded-full bg-[var(--color-bg-secondary)] mt-1.5 overflow-hidden">
                          <div
                            className="h-full bg-[var(--color-accent)] rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Trending Books */}
          <section className="editorial-card p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-xl font-semibold inline-flex items-center gap-2">
                <Flame className="w-4 h-4 text-[var(--color-accent)]" />
                Trending Books
              </h3>
              <Link
                to={ROUTES.EXPLORE}
                className="text-xs font-medium text-[var(--color-accent)] hover:underline"
              >
                See all
              </Link>
            </div>
            <div className="space-y-3">
              {trendingBooks.map((book) => (
                <Link
                  key={book.id}
                  to={ROUTES.bookDetails(book.id)}
                  className="flex items-center gap-3 group py-1"
                >
                  <span className="font-editorial text-lg font-semibold text-[var(--color-text-tertiary)] w-5 text-center">
                    {book.trendingRank}
                  </span>
                  <BookCover book={book} size="xs" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate group-hover:text-[var(--color-accent)]">
                      {book.title}
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)] truncate">
                      {book.author}
                    </p>
                    <BookRating rating={book.averageRating} />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Recent Reviews */}
          <section className="editorial-card p-5 space-y-3.5">
            <h3 className="font-editorial text-xl font-semibold inline-flex items-center gap-2">
              <Star className="w-4 h-4 text-[var(--color-rating)]" />
              Recent Reviews
            </h3>
            <div className="divide-y divide-[var(--color-border)]">
              {recentReviews.map((review) => {
                const reviewer = getUserById(review.userId);
                const book = getBookById(review.bookId);
                if (!reviewer || !book) return null;
                return (
                  <div key={review.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={ROUTES.bookDetails(book.id)}
                        className="font-editorial text-base font-semibold hover:text-[var(--color-accent)] truncate"
                      >
                        {book.title}
                      </Link>
                      <BookRating rating={review.rating} showNumeric={false} />
                    </div>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                      by{' '}
                      <Link
                        to={ROUTES.publicProfile(reviewer.username)}
                        className="text-[var(--color-text-primary)] hover:underline"
                      >
                        {reviewer.name}
                      </Link>
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1.5 line-clamp-2 leading-relaxed">
                      “{review.body}”
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Suggested Readers */}
          <section className="editorial-card p-5 space-y-2">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-editorial text-xl font-semibold">Suggested Readers</h3>
              <Link
                to={ROUTES.EXPLORE}
                className="text-xs font-medium text-[var(--color-accent)] hover:underline"
              >
                Discover
              </Link>
            </div>
            <div className="divide-y divide-[var(--color-border)]">
              {suggestedReaders.map((reader) => (
                <UserCard key={reader.id} user={reader} compact />
              ))}
            </div>
          </section>
        </aside>
      </div>
    </AppShell>
  );
};
