import {
  Book,
  Collection,
  Comment,
  LibraryEntry,
  Notification,
  Post,
  ReadingStatus,
  Review,
  User,
} from '@/types/models';
import { productionApiClient } from './apiClient';

/**
 * Typed endpoint contracts for the Node.js + Express + MongoDB (Mongoose)
 * + JWT + Cloudinary backend.
 */

export interface AuthResponse {
  token: string;
  user: User;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface CloudinarySignatureResponse {
  signature: string;
  timestamp: number;
  cloudName: string;
  apiKey: string;
  folder: string;
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    GOOGLE: '/auth/google',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
  },
  BOOKS: {
    LIST: '/books',
    BY_ID: (id: string) => `/books/${id}`,
    RATE: (id: string) => `/books/${id}/rate`,
    REVIEWS: (id: string) => `/books/${id}/reviews`,
  },
  LIBRARY: {
    LIST: '/library',
    UPSERT: (bookId: string) => `/library/${bookId}`,
    COLLECTIONS: '/collections',
    COLLECTION_BY_ID: (id: string) => `/collections/${id}`,
  },
  SOCIAL: {
    FEED: '/posts/feed',
    POSTS: '/posts',
    LIKE_POST: (id: string) => `/posts/${id}/like`,
    COMMENTS: (id: string) => `/posts/${id}/comments`,
    FOLLOW: (userId: string) => `/users/${userId}/follow`,
    PROFILE: (username: string) => `/users/${username}`,
    NOTIFICATIONS: '/notifications',
    READ_ALL: '/notifications/read-all',
  },
  MEDIA: {
    CLOUDINARY_SIGNATURE: '/media/cloudinary-signature',
  },
} as const;

export const apiServiceContracts = {
  login: (email: string, password: string) =>
    productionApiClient.request<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (payload: { name: string; email: string; username: string; password: string }) =>
    productionApiClient.request<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  fetchBooks: (params?: { q?: string; genre?: string; page?: number }) => {
    const search = new URLSearchParams();
    if (params?.q) search.set('q', params.q);
    if (params?.genre) search.set('genre', params.genre);
    if (params?.page) search.set('page', String(params.page));
    const qs = search.toString();
    return productionApiClient.request<PaginatedResponse<Book>>(
      `${API_ENDPOINTS.BOOKS.LIST}${qs ? `?${qs}` : ''}`
    );
  },

  upsertLibraryStatus: (bookId: string, payload: { status: ReadingStatus; progressPages?: number }) =>
    productionApiClient.request<LibraryEntry>(API_ENDPOINTS.LIBRARY.UPSERT(bookId), {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  createReview: (bookId: string, payload: { rating: number; title?: string; body: string; containsSpoilers: boolean }) =>
    productionApiClient.request<Review>(API_ENDPOINTS.BOOKS.REVIEWS(bookId), {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  createPost: (payload: { bookId: string; imageUrl: string; caption: string; pageNumber?: number }) =>
    productionApiClient.request<Post>(API_ENDPOINTS.SOCIAL.POSTS, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  createComment: (postId: string, body: string) =>
    productionApiClient.request<Comment>(API_ENDPOINTS.SOCIAL.COMMENTS(postId), {
      method: 'POST',
      body: JSON.stringify({ body }),
    }),

  fetchCollections: () =>
    productionApiClient.request<Collection[]>(API_ENDPOINTS.LIBRARY.COLLECTIONS),

  fetchNotifications: () =>
    productionApiClient.request<Notification[]>(API_ENDPOINTS.SOCIAL.NOTIFICATIONS),

  getCloudinarySignature: (folder: 'avatars' | 'posts') =>
    productionApiClient.request<CloudinarySignatureResponse>(
      `${API_ENDPOINTS.MEDIA.CLOUDINARY_SIGNATURE}?folder=${folder}`
    ),
};
