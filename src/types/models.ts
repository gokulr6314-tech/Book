/* ==========================================================================
   BOOOK — CORE DOMAIN DATA MODELS
   All interfaces map cleanly to future REST / GraphQL backend contracts.
   ========================================================================== */

export type ReadingStatus = 'want_to_read' | 'currently_reading' | 'read';

export type AuthProvider = 'email' | 'google';

export interface UserPrivacySettings {
  profileVisibility: 'public' | 'followers';
  libraryVisibility: 'public' | 'followers' | 'private';
  showReadingActivity: boolean;
  allowMessagesFrom: 'everyone' | 'followers' | 'nobody';
}

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  bio: string;
  location?: string;
  avatarUrl: string;
  favouriteGenres: string[];
  featuredBookIds: string[]; // Up to 2 signature books
  followersCount: number;
  followingCount: number;
  booksReadCount: number;
  yearlyReadingGoal: number;
  joinedAt: string;
  isVerifiedReader?: boolean;
  privacy: UserPrivacySettings;
  blockedUserIds: string[];
}

export interface BookCoverTheme {
  bg: string;
  accent: string;
  text: string;
  pattern: 'arch' | 'horizon' | 'monolith' | 'botanical' | 'frame' | 'orbit';
}

export interface Book {
  id: string;
  isbn: string;
  title: string;
  subtitle?: string;
  author: string;
  description: string;
  publishedYear: number;
  publisher: string;
  pageCount: number;
  language: string;
  genres: string[];
  coverUrl: string;
  coverTheme: BookCoverTheme;
  averageRating: number;
  ratingCount: number;
  reviewCount: number;
  readersCount: number;
  trendingRank?: number;
  editorialNote?: string;
}

export interface LibraryEntry {
  id: string;
  userId: string;
  bookId: string;
  status: ReadingStatus;
  rating?: number; // 1 to 5 (supports half-stars or integer)
  isFavourite: boolean;
  progressPages?: number;
  startedAt?: string;
  finishedAt?: string;
  addedAt: string;
  notes?: string;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  rating: number;
  title?: string;
  body: string;
  containsSpoilers: boolean;
  likesCount: number;
  likedByCurrentUser?: boolean;
  createdAt: string;
  readingEdition?: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  body: string;
  createdAt: string;
}

export interface Post {
  id: string;
  userId: string;
  bookId: string;
  imageUrl: string;
  caption: string;
  pageNumber?: number;
  quoteExcerpt?: string;
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
}

export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: string;
}

export interface Collection {
  id: string;
  userId: string;
  title: string;
  description: string;
  bookIds: string[];
  isPublic: boolean;
  coverAccent: string;
  createdAt: string;
  updatedAt: string;
}

export type NotificationType =
  | 'follow'
  | 'like'
  | 'comment'
  | 'review_like'
  | 'book_recommendation'
  | 'milestone';

export interface Notification {
  id: string;
  type: NotificationType;
  actorId: string;
  targetUserId: string;
  postId?: string;
  bookId?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export type SearchCategory = 'all' | 'books' | 'authors' | 'readers' | 'genres';

export type LibraryTab =
  | 'all'
  | 'want_to_read'
  | 'currently_reading'
  | 'read'
  | 'favourites'
  | 'collections';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info' | 'warning';
}
