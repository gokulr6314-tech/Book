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
  SearchCategory,
  User,
} from '@/types/models';
import {
  INITIAL_BOOKS,
  INITIAL_COLLECTIONS,
  INITIAL_COMMENTS,
  INITIAL_FOLLOWS,
  INITIAL_LIBRARY_ENTRIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_REVIEWS,
  INITIAL_USERS,
} from './mockData';

/**
 * BOOOK — Mock Query & Helper Service
 *
 * Pure helper functions over our mock catalog and domain data.
 * Clearly isolated from `services/api/apiClient.ts`.
 */

export const mockCatalogService = {
  getInitialState: () => ({
    books: INITIAL_BOOKS,
    users: INITIAL_USERS,
    currentUserId: 'user-elena',
    libraryEntries: INITIAL_LIBRARY_ENTRIES,
    collections: INITIAL_COLLECTIONS,
    posts: INITIAL_POSTS,
    comments: INITIAL_COMMENTS,
    reviews: INITIAL_REVIEWS,
    follows: INITIAL_FOLLOWS,
    notifications: INITIAL_NOTIFICATIONS,
  }),

  searchAll(
    query: string,
    category: SearchCategory,
    books: Book[],
    users: User[],
    genreFilter?: string,
    minRating?: number
  ) {
    const q = query.trim().toLowerCase();

    const matchedBooks = books.filter((book) => {
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.genres.some((g) => g.toLowerCase().includes(q)) ||
        book.description.toLowerCase().includes(q);
      const matchesGenre = !genreFilter || genreFilter === 'All' || book.genres.includes(genreFilter);
      const matchesRating = !minRating || book.averageRating >= minRating;

      if (category === 'authors') {
        return (!q || book.author.toLowerCase().includes(q)) && matchesGenre && matchesRating;
      }
      if (category === 'genres') {
        return (
          (!q || book.genres.some((g) => g.toLowerCase().includes(q))) && matchesGenre && matchesRating
        );
      }
      return matchesQuery && matchesGenre && matchesRating;
    });

    const matchedReaders = users.filter((u) => {
      if (u.id === 'user-spam-01') return false;
      return (
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.bio.toLowerCase().includes(q) ||
        u.favouriteGenres.some((g) => g.toLowerCase().includes(q))
      );
    });

    const authorMap = new Map<string, { author: string; books: Book[]; avgRating: number }>();
    for (const book of matchedBooks) {
      const existing = authorMap.get(book.author);
      if (existing) {
        existing.books.push(book);
        existing.avgRating =
          existing.books.reduce((sum, b) => sum + b.averageRating, 0) / existing.books.length;
      } else {
        authorMap.set(book.author, { author: book.author, books: [book], avgRating: book.averageRating });
      }
    }

    const genreMap = new Map<string, number>();
    for (const book of books) {
      for (const g of book.genres) {
        if (!q || g.toLowerCase().includes(q)) {
          genreMap.set(g, (genreMap.get(g) ?? 0) + 1);
        }
      }
    }

    return {
      books: matchedBooks,
      readers: matchedReaders,
      authors: Array.from(authorMap.values()),
      genres: Array.from(genreMap.entries()).map(([name, count]) => ({ name, count })),
    };
  },

  getSimilarBooks(targetBook: Book, allBooks: Book[], limit = 4): Book[] {
    return allBooks
      .filter((b) => b.id !== targetBook.id)
      .map((b) => {
        const sharedGenres = b.genres.filter((g) => targetBook.genres.includes(g)).length;
        return { book: b, score: sharedGenres * 2 + (b.author === targetBook.author ? 3 : 0) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.book);
  },

  formatReadingStatus(status: ReadingStatus): string {
    switch (status) {
      case 'want_to_read':
        return 'Want to Read';
      case 'currently_reading':
        return 'Currently Reading';
      case 'read':
        return 'Read';
    }
  },
};

export type MockStoreSnapshot = {
  books: Book[];
  users: User[];
  currentUserId: string;
  libraryEntries: LibraryEntry[];
  collections: Collection[];
  posts: Post[];
  comments: Comment[];
  reviews: Review[];
  follows: Follow[];
  notifications: Notification[];
};
