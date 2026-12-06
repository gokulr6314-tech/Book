/**
 * BOOOK — Production API Client Boundary
 *
 * Typed HTTP client prepared for integration with a Node.js + Express +
 * TypeScript + MongoDB/Mongoose backend using JWT Bearer authentication
 * and Cloudinary media uploads.
 *
 * Note: No mock data or fake backend implementations live inside `services/api/`.
 */

export interface ApiClientConfig {
  baseUrl: string;
  getAuthToken?: () => string | null;
  onUnauthorized?: () => void;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, status: number, code = 'API_ERROR', details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const JWT_STORAGE_KEY = 'boook_jwt_token';

export const jwtTokenStorage = {
  get(): string | null {
    try {
      return window.localStorage.getItem(JWT_STORAGE_KEY);
    } catch {
      return null;
    }
  },
  set(token: string): void {
    try {
      window.localStorage.setItem(JWT_STORAGE_KEY, token);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  },
  clear(): void {
    try {
      window.localStorage.removeItem(JWT_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  },
};

export class BoookApiClient {
  private readonly baseUrl: string;
  private readonly getAuthToken?: () => string | null;
  private readonly onUnauthorized?: () => void;

  constructor(config: ApiClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.getAuthToken = config.getAuthToken;
    this.onUnauthorized = config.onUnauthorized;
  }

  public async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = this.getAuthToken?.();
    const headers = new Headers(init.headers);
    if (!headers.has('Content-Type') && !(init.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.onUnauthorized?.();
      }
      let message = response.statusText || 'Request failed';
      try {
        const body = (await response.json()) as {
          message?: string;
          code?: string;
          details?: unknown;
        };
        if (body.message) message = body.message;
        throw new ApiError(message, response.status, body.code, body.details);
      } catch (err) {
        if (err instanceof ApiError) throw err;
        throw new ApiError(message, response.status);
      }
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }
}

export const productionApiClient = new BoookApiClient({
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  getAuthToken: () => jwtTokenStorage.get(),
  onUnauthorized: () => jwtTokenStorage.clear(),
});
