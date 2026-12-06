/**
 * BOOOK — Production API Client Boundary
 *
 * This module defines the typed HTTP client and endpoint contracts for
 * connecting BOOOK to a real backend service (e.g., REST/GraphQL).
 *
 * Currently, UI state and interactions are powered by `services/mock/`
 * during frontend foundation development. No mock arrays or fallback
 * mutations live inside this file.
 */

export interface ApiClientConfig {
  baseUrl: string;
  getAuthToken?: () => string | null;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(message: string, status: number, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export class BoookApiClient {
  private readonly baseUrl: string;
  private readonly getAuthToken?: () => string | null;

  constructor(config: ApiClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.getAuthToken = config.getAuthToken;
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
      let message = response.statusText || 'Request failed';
      try {
        const body = (await response.json()) as { message?: string; code?: string };
        if (body.message) message = body.message;
        throw new ApiError(message, response.status, body.code);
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
  getAuthToken: () => null,
});
