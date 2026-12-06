import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Calendar,
  Globe,
  Hash,
  Heart,
  MessageSquarePlus,
  ThumbsUp,
} from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { mockCatalogService } from '@/services/mock/mockService';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatRelativeDate } from '@/utils/formatters';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/common/Button';
import { Input, Textarea } from '@/components/common/Input';
import { Modal } from '@/components/common/Modal';
import { EmptyState, ErrorState } from '@/components/common/Feedback';
import { BookDetailsHeader } from '@/components/books/BookDetailsHeader';
import { BookRating } from '@/components/books/BookRating';
import { BookGrid } from '@/components/books/BookGrid';
import { PostCard } from '@/components/posts/PostCard';
import { UserAvatar } from '@/components/users/UserAvatar';

export const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    books,
    users,
    reviews,
    posts,
    libraryEntries,
    getBookById,
    getUserById,
    submitReview,
    toggleReviewLike,
  } = useBoook();

  const book = id ? getBookById(id) : undefined;
  useDocumentTitle(book ? `${book.title} by ${book.author}` : 'Book Not Found');

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewBody, setReviewBody] = useState('');
  const [containsSpoilers, setContainsSpoilers] = useState(false);
  const [revealedSpoilers, setRevealedSpoilers] = useState<Record<string, boolean>>({});
  const [reviewError, setReviewError] = useState('');

  const bookReviews = useMemo(
    () => (book ? reviews.filter((r) => r.bookId === book.id) : []),
    [reviews, book]
  );

  const relatedPosts = useMemo(
    () => (book ? posts.filter((p) => p.bookId === book.id) : []),
    [posts, book]
  );

  const similarBooks = useMemo(
    () => (book ? mockCatalogService.getSimilarBooks(book, books, 4) : []),
    [book, books]
  );

  const readersWhoAdded = useMemo(() => {
    if (!book) return [];
    const entryUserIds = new Set(
      libraryEntries.filter((e) => e.bookId === book.id).map((e) => e.userId)
    );
    // Include readers who reviewed or posted about it so the list always feels alive
    bookReviews.forEach((r) => entryUserIds.add(r.userId));
    relatedPosts.forEach((p) => entryUserIds.add(p.userId));
    return users.filter((u) => entryUserIds.has(u.id) && u.id !== 'user-spam-01');
  }, [book, libraryEntries, bookReviews, relatedPosts, users]);

  if (!book) {
    return (
      <AppShell title="Book Edition">
        <ErrorState
          title="Book not found"
          description="This edition could not be located in the central catalog."
        />
        <div className="text-center mt-6">
          <Link to={ROUTES.EXPLORE}>
            <Button variant="primary">Return to Explore</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewBody.trim().length < 12) {
      setReviewError('Please write at least 12 characters for your review.');
      return;
    }
    setReviewError('');
    submitReview({
      bookId: book.id,
      rating: reviewRating,
      title: reviewTitle,
      body: reviewBody,
      containsSpoilers,
    });
    setReviewTitle('');
    setReviewBody('');
    setContainsSpoilers(false);
    setReviewModalOpen(false);
  };

  return (
    <AppShell title={book.title} subtitle={`Central Edition · ${book.author}`}>
      <div className="space-y-10">
        {/* Main Header */}
        <BookDetailsHeader book={book} onOpenReviewModal={() => setReviewModalOpen(true)} />

        {/* Publication Details + Readers Who Added */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Reviews & Related Posts */}
          <div className="lg:col-span-8 space-y-8">
            {/* Community Reviews */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  Community Reviews ({bookReviews.length})
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setReviewModalOpen(true)}
                  leftIcon={<MessageSquarePlus className="w-4 h-4" />}
                >
                  Write Review
                </Button>
              </div>

              {bookReviews.length > 0 ? (
                <div className="space-y-4">
                  {bookReviews.map((review) => {
                    const reviewer = getUserById(review.userId);
                    if (!reviewer) return null;
                    const spoilerHidden =
                      review.containsSpoilers && !revealedSpoilers[review.id];
                    return (
                      <article key={review.id} className="editorial-card p-5 sm:p-6 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            to={ROUTES.publicProfile(reviewer.username)}
                            className="flex items-center gap-3 group"
                          >
                            <UserAvatar
                              name={reviewer.name}
                              src={reviewer.avatarUrl}
                              size="sm"
                            />
                            <div>
                              <p className="text-sm font-semibold group-hover:text-[var(--color-accent)]">
                                {reviewer.name}
                              </p>
                              <p className="text-xs text-[var(--color-text-secondary)]">
                                {formatRelativeDate(review.createdAt)}
                                {review.readingEdition ? ` · ${review.readingEdition}` : ''}
                              </p>
                            </div>
                          </Link>
                          <BookRating rating={review.rating} />
                        </div>

                        {review.title && (
                          <h3 className="font-editorial text-xl font-semibold">
                            {review.title}
                          </h3>
                        )}

                        {spoilerHidden ? (
                          <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-between gap-3">
                            <span className="text-xs text-[var(--color-text-secondary)]">
                              This review contains plot spoilers.
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                setRevealedSpoilers((prev) => ({ ...prev, [review.id]: true }))
                              }
                            >
                              Reveal Spoiler
                            </Button>
                          </div>
                        ) : (
                          <p className="text-sm text-[var(--color-text-primary)]/90 leading-relaxed">
                            {review.body}
                          </p>
                        )}

                        <div className="pt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleReviewLike(review.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              review.likedByCurrentUser
                                ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]'
                                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>Helpful ({review.likesCount})</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  title="No community reviews yet"
                  description="Be the first reader to share a thoughtful critique of this edition."
                  actionLabel="Write the First Review"
                  onAction={() => setReviewModalOpen(true)}
                />
              )}
            </section>

            {/* Related Posts */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  Related Page Notes ({relatedPosts.length})
                </h2>
                <Link
                  to={`${ROUTES.CREATE_POST}?bookId=${book.id}`}
                  className="text-xs font-medium text-[var(--color-accent)] hover:underline"
                >
                  Share a page from this book →
                </Link>
              </div>
              {relatedPosts.length > 0 ? (
                <div className="space-y-5">
                  {relatedPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No page photos shared yet"
                  description="Capture an underlined passage or favourite page from this book."
                />
              )}
            </section>
          </div>

          {/* Right: Publication Metadata + Readers */}
          <aside className="lg:col-span-4 space-y-6">
            <section className="editorial-card p-5 space-y-4">
              <h3 className="font-editorial text-xl font-semibold">Publication Details</h3>
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--color-text-secondary)] inline-flex items-center gap-2">
                    <Building2 className="w-4 h-4" /> Publisher
                  </dt>
                  <dd className="font-medium text-right">{book.publisher}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--color-text-secondary)] inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> First Published
                  </dt>
                  <dd className="font-medium">{book.publishedYear}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--color-text-secondary)] inline-flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> Length
                  </dt>
                  <dd className="font-medium">{book.pageCount} pages</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--color-text-secondary)] inline-flex items-center gap-2">
                    <Globe className="w-4 h-4" /> Language
                  </dt>
                  <dd className="font-medium text-right">{book.language}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--color-text-secondary)] inline-flex items-center gap-2">
                    <Hash className="w-4 h-4" /> ISBN
                  </dt>
                  <dd className="font-mono text-xs">{book.isbn}</dd>
                </div>
              </dl>
            </section>

            <section className="editorial-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-xl font-semibold">Readers Shelving This</h3>
                <span className="text-xs text-[var(--color-text-secondary)]">
                  {readersWhoAdded.length} shown
                </span>
              </div>
              <div className="space-y-3">
                {readersWhoAdded.map((reader) => (
                  <Link
                    key={reader.id}
                    to={ROUTES.publicProfile(reader.username)}
                    className="flex items-center gap-3 p-2 rounded-[var(--radius-md)] hover:bg-[var(--color-bg-secondary)] transition-colors"
                  >
                    <UserAvatar name={reader.name} src={reader.avatarUrl} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{reader.name}</p>
                      <p className="text-xs text-[var(--color-text-secondary)] truncate">
                        @{reader.username}
                      </p>
                    </div>
                    <Heart className="w-3.5 h-3.5 text-[var(--color-accent)] opacity-70" />
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>

        {/* Similar Books */}
        <section className="pt-4 border-t border-[var(--color-border)]">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold mb-5">
            Similar Editions to Explore
          </h2>
          <BookGrid books={similarBooks} columns={4} />
        </section>
      </div>

      {/* Write Review Modal */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title={`Review ${book.title}`}
        subtitle={`by ${book.author}`}
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2">
              Your Rating
            </span>
            <BookRating
              rating={reviewRating}
              interactive
              onRate={setReviewRating}
              size="lg"
            />
          </div>

          <Input
            label="Review Headline (Optional)"
            value={reviewTitle}
            onChange={(e) => setReviewTitle(e.target.value)}
            placeholder="Summarize your reading impression..."
          />

          <Textarea
            label="Your Review"
            value={reviewBody}
            onChange={(e) => setReviewBody(e.target.value)}
            error={reviewError}
            placeholder="What stayed with you about the prose, themes, or atmosphere?"
          />

          <label className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={containsSpoilers}
              onChange={(e) => setContainsSpoilers(e.target.checked)}
              className="accent-[var(--color-accent)]"
            />
            <span>Mark review as containing plot spoilers</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="ghost" onClick={() => setReviewModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Publish Review</Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
