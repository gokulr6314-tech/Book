import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  Book,
  Collection,
  Comment,
  Follow,
  LibraryEntry,
  Notification,
  Post,
  ReadingStatus,
  Review,
  ToastMessage,
  User,
} from '@/types/models';
import { mockCatalogService } from '@/services/mock/mockService';
import { generateAvatarSvg } from '@/utils/artwork';

interface BoookContextValue {
  // Core domain entities
  books: Book[];
  users: User[];
  currentUser: User;
  isAuthenticated: boolean;
  libraryEntries: LibraryEntry[];
  collections: Collection[];
  posts: Post[];
  comments: Comment[];
  reviews: Review[];
  follows: Follow[];
  notifications: Notification[];
  unreadNotificationsCount: number;
  toasts: ToastMessage[];

  // Toast actions
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  // Auth & Onboarding actions
  loginWithEmail: (email: string) => void;
  loginWithGoogle: () => void;
  registerAccount: (payload: { name: string; email: string; username: string }) => void;
  logout: () => void;
  updateCurrentUser: (patch: Partial<User>) => void;
  completeOnboarding: (payload: {
    name: string;
    location: string;
    yearlyReadingGoal: number;
    bio: string;
    avatarUrl?: string;
    favouriteGenres: string[];
    favouriteBookIds: string[];
    featuredBookIds: string[];
  }) => void;

  // Library & Book actions
  getBookById: (id: string) => Book | undefined;
  getLibraryEntry: (bookId: string, userId?: string) => LibraryEntry | undefined;
  setBookStatus: (bookId: string, status: ReadingStatus) => void;
  removeBookFromLibrary: (bookId: string) => void;
  toggleBookFavourite: (bookId: string) => void;
  rateBook: (bookId: string, rating: number) => void;
  updateReadingProgress: (bookId: string, pages: number) => void;
  submitReview: (payload: {
    bookId: string;
    rating: number;
    title?: string;
    body: string;
    containsSpoilers: boolean;
  }) => void;
  toggleReviewLike: (reviewId: string) => void;

  // Collections
  createCollection: (payload: {
    title: string;
    description: string;
    bookIds: string[];
    isPublic: boolean;
  }) => Collection;
  toggleBookInCollection: (collectionId: string, bookId: string) => void;
  deleteCollection: (collectionId: string) => void;

  // Social & Posts
  isFollowing: (targetUserId: string) => boolean;
  toggleFollow: (targetUserId: string) => void;
  toggleLikePost: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  addComment: (postId: string, body: string) => void;
  createPost: (payload: {
    bookId: string;
    imageUrl: string;
    caption: string;
    pageNumber?: number;
  }) => Post;

  // Notifications & Settings
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;
  getUserById: (userId: string) => User | undefined;
  getUserByUsername: (username: string) => User | undefined;
}

const BoookContext = createContext<BoookContextValue | null>(null);

export const BoookProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => mockCatalogService.getInitialState(), []);

  const [books, setBooks] = useState<Book[]>(initial.books);
  const [users, setUsers] = useState<User[]>(initial.users);
  const [currentUserId, setCurrentUserId] = useState<string>(initial.currentUserId);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [libraryEntries, setLibraryEntries] = useState<LibraryEntry[]>(initial.libraryEntries);
  const [collections, setCollections] = useState<Collection[]>(initial.collections);
  const [posts, setPosts] = useState<Post[]>(initial.posts);
  const [comments, setComments] = useState<Comment[]>(initial.comments);
  const [reviews, setReviews] = useState<Review[]>(initial.reviews);
  const [follows, setFollows] = useState<Follow[]>(initial.follows);
  const [notifications, setNotifications] = useState<Notification[]>(initial.notifications);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? users[0],
    [users, currentUserId]
  );

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => n.targetUserId === currentUser.id && !n.isRead).length,
    [notifications, currentUser.id]
  );

  const getBookById = useCallback((id: string) => books.find((b) => b.id === id), [books]);
  const getUserById = useCallback((id: string) => users.find((u) => u.id === id), [users]);
  const getUserByUsername = useCallback(
    (username: string) =>
      users.find((u) => u.username.toLowerCase() === username.toLowerCase()),
    [users]
  );

  const loginWithEmail = useCallback(
    (email: string) => {
      const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        setCurrentUserId(existing.id);
      }
      setIsAuthenticated(true);
      showToast({
        title: 'Welcome back to BOOOK',
        description: `Signed in as ${existing ? existing.name : currentUser.name}.`,
        variant: 'success',
      });
    },
    [users, currentUser.name, showToast]
  );

  const loginWithGoogle = useCallback(() => {
    setCurrentUserId('user-elena');
    setIsAuthenticated(true);
    showToast({
      title: 'Signed in with Google',
      description: 'Welcome back, Elena Vance.',
      variant: 'success',
    });
  }, [showToast]);

  const registerAccount = useCallback(
    ({ name, email, username }: { name: string; email: string; username: string }) => {
      const newId = `user-${Date.now()}`;
      const newUser: User = {
        id: newId,
        name: name.trim(),
        username: username.trim().toLowerCase(),
        email: email.trim(),
        bio: 'New reader on BOOOK building a personal library.',
        location: '',
        avatarUrl: generateAvatarSvg(name, '#804B50'),
        favouriteGenres: [],
        featuredBookIds: [],
        followersCount: 0,
        followingCount: 0,
        booksReadCount: 0,
        yearlyReadingGoal: 24,
        joinedAt: new Date().toISOString(),
        privacy: {
          profileVisibility: 'public',
          libraryVisibility: 'public',
          showReadingActivity: true,
          allowMessagesFrom: 'followers',
        },
        blockedUserIds: [],
      };
      setUsers((prev) => [newUser, ...prev]);
      setCurrentUserId(newId);
      setIsAuthenticated(true);
      showToast({
        title: 'Account created',
        description: 'Let’s personalize your reading shelves.',
        variant: 'success',
      });
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    showToast({
      title: 'Signed out',
      description: 'You can sign back in anytime.',
      variant: 'info',
    });
  }, [showToast]);

  const updateCurrentUser = useCallback(
    (patch: Partial<User>) => {
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u))
      );
    },
    [currentUser.id]
  );

  const completeOnboarding = useCallback(
    (payload: {
      name: string;
      location: string;
      yearlyReadingGoal: number;
      bio: string;
      avatarUrl?: string;
      favouriteGenres: string[];
      favouriteBookIds: string[];
      featuredBookIds: string[];
    }) => {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? {
                ...u,
                name: payload.name || u.name,
                location: payload.location,
                yearlyReadingGoal: payload.yearlyReadingGoal,
                bio: payload.bio || u.bio,
                avatarUrl: payload.avatarUrl || u.avatarUrl,
                favouriteGenres: payload.favouriteGenres,
                featuredBookIds: payload.featuredBookIds.slice(0, 2),
              }
            : u
        )
      );

      // Add selected favourite books into library if not already present
      setLibraryEntries((prev) => {
        const next = [...prev];
        for (const bookId of payload.favouriteBookIds) {
          const exists = next.some((e) => e.userId === currentUser.id && e.bookId === bookId);
          if (!exists) {
            next.unshift({
              id: `lib-${Date.now()}-${bookId}`,
              userId: currentUser.id,
              bookId,
              status: 'read',
              isFavourite: true,
              rating: 5,
              addedAt: new Date().toISOString(),
            });
          }
        }
        return next;
      });

      showToast({
        title: 'Your library is ready',
        description: 'Welcome to the BOOOK reading community.',
        variant: 'success',
      });
    },
    [currentUser.id, showToast]
  );

  const getLibraryEntry = useCallback(
    (bookId: string, userId = currentUser.id) =>
      libraryEntries.find((e) => e.userId === userId && e.bookId === bookId),
    [libraryEntries, currentUser.id]
  );

  const setBookStatus = useCallback(
    (bookId: string, status: ReadingStatus) => {
      const book = books.find((b) => b.id === bookId);
      setLibraryEntries((prev) => {
        const existing = prev.find((e) => e.userId === currentUser.id && e.bookId === bookId);
        if (existing) {
          return prev.map((e) =>
            e.id === existing.id
              ? {
                  ...e,
                  status,
                  finishedAt: status === 'read' ? new Date().toISOString() : e.finishedAt,
                  startedAt:
                    status === 'currently_reading' ? new Date().toISOString() : e.startedAt,
                }
              : e
          );
        }
        const entry: LibraryEntry = {
          id: `lib-${Date.now()}`,
          userId: currentUser.id,
          bookId,
          status,
          isFavourite: false,
          addedAt: new Date().toISOString(),
          startedAt: status === 'currently_reading' ? new Date().toISOString() : undefined,
          finishedAt: status === 'read' ? new Date().toISOString() : undefined,
        };
        return [entry, ...prev];
      });

      const label = mockCatalogService.formatReadingStatus(status);
      showToast({
        title: `Moved to ${label}`,
        description: book ? `${book.title} updated in your library.` : undefined,
        variant: 'success',
      });
    },
    [books, currentUser.id, showToast]
  );

  const removeBookFromLibrary = useCallback(
    (bookId: string) => {
      const book = books.find((b) => b.id === bookId);
      setLibraryEntries((prev) =>
        prev.filter((e) => !(e.userId === currentUser.id && e.bookId === bookId))
      );
      showToast({
        title: 'Removed from library',
        description: book ? `${book.title} was removed.` : undefined,
        variant: 'info',
      });
    },
    [books, currentUser.id, showToast]
  );

  const toggleBookFavourite = useCallback(
    (bookId: string) => {
      setLibraryEntries((prev) => {
        const existing = prev.find((e) => e.userId === currentUser.id && e.bookId === bookId);
        if (existing) {
          return prev.map((e) =>
            e.id === existing.id ? { ...e, isFavourite: !e.isFavourite } : e
          );
        }
        return [
          {
            id: `lib-${Date.now()}`,
            userId: currentUser.id,
            bookId,
            status: 'read',
            isFavourite: true,
            addedAt: new Date().toISOString(),
          },
          ...prev,
        ];
      });
    },
    [currentUser.id]
  );

  const rateBook = useCallback(
    (bookId: string, rating: number) => {
      setLibraryEntries((prev) => {
        const existing = prev.find((e) => e.userId === currentUser.id && e.bookId === bookId);
        if (existing) {
          return prev.map((e) => (e.id === existing.id ? { ...e, rating } : e));
        }
        return [
          {
            id: `lib-${Date.now()}`,
            userId: currentUser.id,
            bookId,
            status: 'read',
            rating,
            isFavourite: false,
            addedAt: new Date().toISOString(),
          },
          ...prev,
        ];
      });
      setBooks((prev) =>
        prev.map((b) => {
          if (b.id !== bookId) return b;
          const nextCount = b.ratingCount + 1;
          const nextAvg = Number(
            (((b.averageRating * b.ratingCount + rating) / nextCount)).toFixed(2)
          );
          return { ...b, averageRating: Math.min(5, nextAvg), ratingCount: nextCount };
        })
      );
      showToast({
        title: `Rated ${rating} / 5`,
        description: 'Your rating has been recorded in your library.',
        variant: 'success',
      });
    },
    [currentUser.id, showToast]
  );

  const updateReadingProgress = useCallback(
    (bookId: string, pages: number) => {
      setLibraryEntries((prev) =>
        prev.map((e) =>
          e.userId === currentUser.id && e.bookId === bookId
            ? { ...e, progressPages: Math.max(0, pages) }
            : e
        )
      );
    },
    [currentUser.id]
  );

  const submitReview = useCallback(
    ({
      bookId,
      rating,
      title,
      body,
      containsSpoilers,
    }: {
      bookId: string;
      rating: number;
      title?: string;
      body: string;
      containsSpoilers: boolean;
    }) => {
      const newReview: Review = {
        id: `rev-${Date.now()}`,
        bookId,
        userId: currentUser.id,
        rating,
        title: title?.trim() || undefined,
        body: body.trim(),
        containsSpoilers,
        likesCount: 0,
        likedByCurrentUser: false,
        createdAt: new Date().toISOString(),
      };
      setReviews((prev) => [newReview, ...prev]);
      rateBook(bookId, rating);
      setBooks((prev) =>
        prev.map((b) => (b.id === bookId ? { ...b, reviewCount: b.reviewCount + 1 } : b))
      );
      showToast({
        title: 'Review published',
        description: 'Thank you for contributing to the community edition.',
        variant: 'success',
      });
    },
    [currentUser.id, rateBook, showToast]
  );

  const toggleReviewLike = useCallback((reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id !== reviewId) return r;
        const liked = !r.likedByCurrentUser;
        return {
          ...r,
          likedByCurrentUser: liked,
          likesCount: liked ? r.likesCount + 1 : Math.max(0, r.likesCount - 1),
        };
      })
    );
  }, []);

  const createCollection = useCallback(
    (payload: { title: string; description: string; bookIds: string[]; isPublic: boolean }) => {
      const newCollection: Collection = {
        id: `col-${Date.now()}`,
        userId: currentUser.id,
        title: payload.title.trim(),
        description: payload.description.trim(),
        bookIds: payload.bookIds,
        isPublic: payload.isPublic,
        coverAccent: '#804B50',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCollections((prev) => [newCollection, ...prev]);
      showToast({
        title: 'Collection created',
        description: `"${newCollection.title}" is now on your shelf.`,
        variant: 'success',
      });
      return newCollection;
    },
    [currentUser.id, showToast]
  );

  const toggleBookInCollection = useCallback((collectionId: string, bookId: string) => {
    setCollections((prev) =>
      prev.map((c) => {
        if (c.id !== collectionId) return c;
        const exists = c.bookIds.includes(bookId);
        return {
          ...c,
          bookIds: exists ? c.bookIds.filter((id) => id !== bookId) : [...c.bookIds, bookId],
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }, []);

  const deleteCollection = useCallback(
    (collectionId: string) => {
      setCollections((prev) => prev.filter((c) => c.id !== collectionId));
      showToast({
        title: 'Collection deleted',
        variant: 'info',
      });
    },
    [showToast]
  );

  const isFollowing = useCallback(
    (targetUserId: string) =>
      follows.some((f) => f.followerId === currentUser.id && f.followingId === targetUserId),
    [follows, currentUser.id]
  );

  const toggleFollow = useCallback(
    (targetUserId: string) => {
      if (targetUserId === currentUser.id) return;
      const already = follows.some(
        (f) => f.followerId === currentUser.id && f.followingId === targetUserId
      );
      if (already) {
        setFollows((prev) =>
          prev.filter((f) => !(f.followerId === currentUser.id && f.followingId === targetUserId))
        );
        setUsers((prev) =>
          prev.map((u) => {
            if (u.id === targetUserId)
              return { ...u, followersCount: Math.max(0, u.followersCount - 1) };
            if (u.id === currentUser.id)
              return { ...u, followingCount: Math.max(0, u.followingCount - 1) };
            return u;
          })
        );
      } else {
        setFollows((prev) => [
          ...prev,
          {
            id: `fol-${Date.now()}`,
            followerId: currentUser.id,
            followingId: targetUserId,
            createdAt: new Date().toISOString(),
          },
        ]);
        setUsers((prev) =>
          prev.map((u) => {
            if (u.id === targetUserId) return { ...u, followersCount: u.followersCount + 1 };
            if (u.id === currentUser.id) return { ...u, followingCount: u.followingCount + 1 };
            return u;
          })
        );
        const target = users.find((u) => u.id === targetUserId);
        showToast({
          title: `Following ${target?.name ?? 'reader'}`,
          variant: 'success',
        });
      }
    },
    [follows, currentUser.id, users, showToast]
  );

  const toggleLikePost = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const nextLiked = !p.isLiked;
        return {
          ...p,
          isLiked: nextLiked,
          likesCount: nextLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1),
        };
      })
    );
  }, []);

  const toggleSavePost = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, isSaved: !p.isSaved } : p))
    );
  }, []);

  const addComment = useCallback(
    (postId: string, body: string) => {
      const trimmed = body.trim();
      if (!trimmed) return;
      const newComment: Comment = {
        id: `com-${Date.now()}`,
        postId,
        userId: currentUser.id,
        body: trimmed,
        createdAt: new Date().toISOString(),
      };
      setComments((prev) => [...prev, newComment]);
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
        )
      );
    },
    [currentUser.id]
  );

  const createPost = useCallback(
    (payload: { bookId: string; imageUrl: string; caption: string; pageNumber?: number }) => {
      const newPost: Post = {
        id: `post-${Date.now()}`,
        userId: currentUser.id,
        bookId: payload.bookId,
        imageUrl: payload.imageUrl,
        caption: payload.caption.trim(),
        pageNumber: payload.pageNumber,
        likesCount: 0,
        commentsCount: 0,
        isLiked: false,
        isSaved: false,
        createdAt: new Date().toISOString(),
      };
      setPosts((prev) => [newPost, ...prev]);
      showToast({
        title: 'Page shared to feed',
        description: 'Your reading moment is now live for followers.',
        variant: 'success',
      });
      return newPost;
    },
    [currentUser.id, showToast]
  );

  const markNotificationRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast({
      title: 'All caught up',
      description: 'All notifications marked as read.',
      variant: 'info',
    });
  }, [showToast]);

  const blockUser = useCallback(
    (userId: string) => {
      updateCurrentUser({
        blockedUserIds: Array.from(new Set([...currentUser.blockedUserIds, userId])),
      });
      setFollows((prev) =>
        prev.filter((f) => !(f.followerId === currentUser.id && f.followingId === userId))
      );
      showToast({
        title: 'User blocked',
        description: 'You can manage blocked accounts anytime in Settings.',
        variant: 'info',
      });
    },
    [currentUser.blockedUserIds, currentUser.id, updateCurrentUser, showToast]
  );

  const unblockUser = useCallback(
    (userId: string) => {
      updateCurrentUser({
        blockedUserIds: currentUser.blockedUserIds.filter((id) => id !== userId),
      });
      showToast({
        title: 'User unblocked',
        variant: 'info',
      });
    },
    [currentUser.blockedUserIds, updateCurrentUser, showToast]
  );

  const value: BoookContextValue = {
    books,
    users,
    currentUser,
    isAuthenticated,
    libraryEntries,
    collections,
    posts,
    comments,
    reviews,
    follows,
    notifications,
    unreadNotificationsCount,
    toasts,
    showToast,
    dismissToast,
    loginWithEmail,
    loginWithGoogle,
    registerAccount,
    logout,
    updateCurrentUser,
    completeOnboarding,
    getBookById,
    getLibraryEntry,
    setBookStatus,
    removeBookFromLibrary,
    toggleBookFavourite,
    rateBook,
    updateReadingProgress,
    submitReview,
    toggleReviewLike,
    createCollection,
    toggleBookInCollection,
    deleteCollection,
    isFollowing,
    toggleFollow,
    toggleLikePost,
    toggleSavePost,
    addComment,
    createPost,
    markNotificationRead,
    markAllNotificationsRead,
    blockUser,
    unblockUser,
    getUserById,
    getUserByUsername,
  };

  return <BoookContext.Provider value={value}>{children}</BoookContext.Provider>;
};

export function useBoook(): BoookContextValue {
  const ctx = useContext(BoookContext);
  if (!ctx) {
    throw new Error('useBoook must be used inside a BoookProvider');
  }
  return ctx;
}
