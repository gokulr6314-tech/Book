import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookMarked, MapPin, PenLine, ShieldBan, Sparkles } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/common/Button';
import { Modal } from '@/components/common/Modal';
import { EmptyState, ErrorState } from '@/components/common/Feedback';
import { UserAvatar } from '@/components/users/UserAvatar';
import { FollowButton } from '@/components/users/FollowButton';
import { UserCard } from '@/components/users/UserCard';
import { BookCover } from '@/components/books/BookCover';
import { BookGrid } from '@/components/books/BookGrid';
import { BookRating } from '@/components/books/BookRating';
import { PostCard } from '@/components/posts/PostCard';
import { CollectionCard } from '@/components/library/CollectionCard';

type ProfileTab = 'posts' | 'library' | 'reviews' | 'ratings' | 'collections';

export const ProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const {
    currentUser,
    users,
    books,
    posts,
    reviews,
    libraryEntries,
    collections,
    follows,
    getUserByUsername,
    getBookById,
    blockUser,
  } = useBoook();

  const profileUser = username ? getUserByUsername(username) : currentUser;
  const isOwnProfile = Boolean(profileUser && profileUser.id === currentUser.id);

  useDocumentTitle(profileUser ? `${profileUser.name} (@${profileUser.username})` : 'Reader Profile');

  const [activeTab, setActiveTab] = useState<ProfileTab>('posts');
  const [followModal, setFollowModal] = useState<'followers' | 'following' | null>(null);

  const featuredBooks = useMemo(() => {
    if (!profileUser) return [];
    return profileUser.featuredBookIds
      .map((id) => getBookById(id))
      .filter((b): b is NonNullable<typeof b> => Boolean(b));
  }, [profileUser, getBookById]);

  const userPosts = useMemo(
    () => (profileUser ? posts.filter((p) => p.userId === profileUser.id) : []),
    [posts, profileUser]
  );

  const userReviews = useMemo(
    () => (profileUser ? reviews.filter((r) => r.userId === profileUser.id) : []),
    [reviews, profileUser]
  );

  const userLibraryEntries = useMemo(
    () => (profileUser ? libraryEntries.filter((e) => e.userId === profileUser.id) : []),
    [libraryEntries, profileUser]
  );

  const userLibraryBooks = useMemo(() => {
    const ids = userLibraryEntries.map((e) => e.bookId);
    // For public profiles without explicit seeded entries, showcase their featured + reviewed books
    if (ids.length === 0 && profileUser) {
      const combined = new Set([
        ...profileUser.featuredBookIds,
        ...userReviews.map((r) => r.bookId),
      ]);
      return books.filter((b) => combined.has(b.id));
    }
    return ids
      .map((id) => getBookById(id))
      .filter((b): b is NonNullable<typeof b> => Boolean(b));
  }, [userLibraryEntries, profileUser, userReviews, books, getBookById]);

  const ratedEntries = useMemo(() => {
    if (userLibraryEntries.some((e) => e.rating)) {
      return userLibraryEntries
        .filter((e) => typeof e.rating === 'number')
        .map((e) => ({ book: getBookById(e.bookId), rating: e.rating! }))
        .filter((x): x is { book: NonNullable<typeof x.book>; rating: number } => Boolean(x.book));
    }
    return userReviews
      .map((r) => ({ book: getBookById(r.bookId), rating: r.rating }))
      .filter((x): x is { book: NonNullable<typeof x.book>; rating: number } => Boolean(x.book));
  }, [userLibraryEntries, userReviews, getBookById]);

  const userCollections = useMemo(() => {
    if (!profileUser) return [];
    return collections.filter(
      (c) => c.userId === profileUser.id && (isOwnProfile || c.isPublic)
    );
  }, [collections, profileUser, isOwnProfile]);

  const modalUsers = useMemo(() => {
    if (!profileUser || !followModal) return [];
    if (followModal === 'followers') {
      const followerIds = new Set(
        follows.filter((f) => f.followingId === profileUser.id).map((f) => f.followerId)
      );
      const list = users.filter((u) => followerIds.has(u.id));
      return list.length > 0 ? list : users.filter((u) => u.id !== profileUser.id && u.id !== 'user-spam-01').slice(0, 3);
    }
    const followingIds = new Set(
      follows.filter((f) => f.followerId === profileUser.id).map((f) => f.followingId)
    );
    const list = users.filter((u) => followingIds.has(u.id));
    return list.length > 0 ? list : users.filter((u) => u.id !== profileUser.id && u.id !== 'user-spam-01').slice(0, 3);
  }, [profileUser, followModal, follows, users]);

  if (!profileUser) {
    return (
      <AppShell title="Profile">
        <ErrorState
          title="Reader not found"
          description="This reader profile doesn’t exist or may have changed their username."
        />
      </AppShell>
    );
  }

  const tabs: Array<{ id: ProfileTab; label: string; count: number }> = [
    { id: 'posts', label: 'Posts', count: userPosts.length },
    { id: 'library', label: 'Library', count: userLibraryBooks.length },
    { id: 'reviews', label: 'Reviews', count: userReviews.length },
    { id: 'ratings', label: 'Ratings', count: ratedEntries.length },
    { id: 'collections', label: 'Collections', count: userCollections.length },
  ];

  return (
    <AppShell
      title={isOwnProfile ? 'My Profile' : profileUser.name}
      subtitle={`@${profileUser.username}`}
    >
      {/* Profile Hero Header */}
      <section className="editorial-card p-6 sm:p-8 mb-8">
        <div className="flex flex-col lg:flex-row gap-8 justify-between">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <UserAvatar name={profileUser.name} src={profileUser.avatarUrl} size="xl" />
            <div className="space-y-3 max-w-xl">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold">
                    {profileUser.name}
                  </h2>
                  {profileUser.isVerifiedReader && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]">
                      Curator
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  @{profileUser.username}
                  {profileUser.location && (
                    <span className="inline-flex items-center gap-1 ml-2.5">
                      <MapPin className="w-3.5 h-3.5" /> {profileUser.location}
                    </span>
                  )}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[var(--color-text-primary)]/90 leading-relaxed">
                {profileUser.bio}
              </p>

              {/* Followers / Following / Books Read */}
              <div className="flex flex-wrap items-center gap-5 pt-1 text-sm">
                <button
                  type="button"
                  onClick={() => setFollowModal('followers')}
                  className="hover:text-[var(--color-accent)] cursor-pointer"
                >
                  <strong className="font-semibold">{profileUser.followersCount}</strong>{' '}
                  <span className="text-[var(--color-text-secondary)]">Followers</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFollowModal('following')}
                  className="hover:text-[var(--color-accent)] cursor-pointer"
                >
                  <strong className="font-semibold">{profileUser.followingCount}</strong>{' '}
                  <span className="text-[var(--color-text-secondary)]">Following</span>
                </button>
                <span>
                  <strong className="font-semibold">{profileUser.booksReadCount}</strong>{' '}
                  <span className="text-[var(--color-text-secondary)]">Books Read</span>
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {isOwnProfile ? (
                  <>
                    <Link to={ROUTES.SETTINGS}>
                      <Button variant="outline" size="sm" leftIcon={<PenLine className="w-3.5 h-3.5" />}>
                        Edit Profile
                      </Button>
                    </Link>
                    <Link to={ROUTES.LIBRARY}>
                      <Button variant="secondary" size="sm" leftIcon={<BookMarked className="w-3.5 h-3.5" />}>
                        Manage Library
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <FollowButton userId={profileUser.id} size="md" />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => blockUser(profileUser.id)}
                      leftIcon={<ShieldBan className="w-3.5 h-3.5" />}
                    >
                      Block
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Two Featured Books */}
          {featuredBooks.length > 0 && (
            <div className="lg:border-l lg:border-[var(--color-border)] lg:pl-8 shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] inline-flex items-center gap-1.5 mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Signature Featured Books
              </p>
              <div className="flex gap-4">
                {featuredBooks.slice(0, 2).map((book) => (
                  <Link
                    key={book.id}
                    to={ROUTES.bookDetails(book.id)}
                    className="group w-28"
                  >
                    <BookCover book={book} size="md" className="w-full" interactive />
                    <p className="font-editorial text-sm font-semibold mt-2 truncate group-hover:text-[var(--color-accent)]">
                      {book.title}
                    </p>
                    <p className="text-[11px] text-[var(--color-text-secondary)] truncate">
                      {book.author}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Profile Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-[var(--color-border)] mb-6">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 -mb-[1px] inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                  : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="px-1.5 py-0.5 rounded-full text-[11px] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'posts' && (
        <div className="max-w-2xl space-y-6">
          {userPosts.length > 0 ? (
            userPosts.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <EmptyState
              title="No shared pages yet"
              description="Pages shared by this reader will appear in their journal."
            />
          )}
        </div>
      )}

      {activeTab === 'library' && (
        <BookGrid
          books={userLibraryBooks}
          columns={4}
          emptyTitle="No public books shelved"
          emptyDescription="Books added to this reader's shelves will appear here."
        />
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-4 max-w-3xl">
          {userReviews.length > 0 ? (
            userReviews.map((review) => {
              const book = getBookById(review.bookId);
              if (!book) return null;
              return (
                <article key={review.id} className="editorial-card p-5 flex gap-4">
                  <Link to={ROUTES.bookDetails(book.id)} className="shrink-0">
                    <BookCover book={book} size="sm" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={ROUTES.bookDetails(book.id)}
                        className="font-editorial text-xl font-semibold hover:text-[var(--color-accent)]"
                      >
                        {book.title}
                      </Link>
                      <BookRating rating={review.rating} />
                    </div>
                    {review.title && (
                      <p className="font-medium text-sm mt-1">{review.title}</p>
                    )}
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">
                      {review.body}
                    </p>
                  </div>
                </article>
              );
            })
          ) : (
            <EmptyState
              title="No reviews written yet"
              description="Book critiques and impressions will appear here."
            />
          )}
        </div>
      )}

      {activeTab === 'ratings' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ratedEntries.length > 0 ? (
            ratedEntries.map(({ book, rating }) => (
              <Link
                key={book.id}
                to={ROUTES.bookDetails(book.id)}
                className="editorial-card p-4 flex items-center gap-3.5 hover:border-[var(--color-border-strong)]"
              >
                <BookCover book={book} size="xs" />
                <div className="min-w-0 flex-1">
                  <p className="font-editorial text-lg font-semibold truncate">{book.title}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mb-1">{book.author}</p>
                  <BookRating rating={rating} />
                </div>
              </Link>
            ))
          ) : (
            <EmptyState
              title="No ratings recorded"
              description="Star ratings given to books will be cataloged here."
            />
          )}
        </div>
      )}

      {activeTab === 'collections' && (
        <div>
          {userCollections.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {userCollections.map((col) => (
                <CollectionCard key={col.id} collection={col} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No public collections"
              description="Curated shelves created by this reader will appear here."
            />
          )}
        </div>
      )}

      {/* Followers / Following Modal */}
      <Modal
        isOpen={Boolean(followModal)}
        onClose={() => setFollowModal(null)}
        title={followModal === 'followers' ? 'Followers' : 'Following'}
        subtitle={`@${profileUser.username}`}
        size="sm"
      >
        <div className="divide-y divide-[var(--color-border)]">
          {modalUsers.map((u) => (
            <UserCard key={u.id} user={u} compact />
          ))}
        </div>
      </Modal>
    </AppShell>
  );
};
