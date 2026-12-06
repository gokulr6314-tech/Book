import { ReadingStatus } from '@/types/models';

export const ROUTES = {
  LANDING: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  ONBOARDING: '/onboarding',
  HOME: '/home',
  EXPLORE: '/explore',
  SEARCH: '/search',
  BOOK_DETAILS: '/books/:id',
  bookDetails: (id: string) => `/books/${id}`,
  LIBRARY: '/library',
  CREATE_POST: '/create',
  PROFILE: '/profile',
  PUBLIC_PROFILE: '/profile/:username',
  publicProfile: (username: string) => `/profile/${username}`,
  ACTIVITY: '/activity',
  SETTINGS: '/settings',
} as const;

export const LITERARY_GENRES = [
  'Literary Fiction',
  'Speculative & Sci-Fi',
  'Essays & Memoir',
  'Philosophy',
  'Mystery & Noir',
  'Historical Fiction',
  'Poetry',
  'Art & Architecture',
  'World Literature',
  'Magical Realism',
  'Classic Literature',
  'Natural History',
] as const;

export const READING_STATUS_LABELS: Record<ReadingStatus, string> = {
  want_to_read: 'Want to Read',
  currently_reading: 'Currently Reading',
  read: 'Read',
};

export const READING_STATUS_SHORT: Record<ReadingStatus, string> = {
  want_to_read: 'Want to Read',
  currently_reading: 'Reading',
  read: 'Read',
};

export const DESIGN_CONSTANTS = {
  APP_NAME: 'BOOOK',
  TAGLINE: 'Every book has one central identity. Every reader has a living library.',
  MAX_FEATURED_BOOKS: 2,
} as const;
