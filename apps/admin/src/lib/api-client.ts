import { getAccessToken } from './auth-token';
import type { ApiError } from './schemas';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003';

/**
 * Lightweight fetch wrapper for the Laravel API.
 *
 * - Automatically prepends the API base URL
 * - Attaches the JWT Authorization header from the in-memory store
 * - Parses JSON responses
 * - Throws typed ApiError on non-2xx responses
 *
 * Usage:
 *   const data = await apiFetch<AuthResponse>('/api/auth/login', {
 *     method: 'POST',
 *     body: JSON.stringify({ email, password }),
 *   });
 */
export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  // Use explicitly passed token, fall back to in-memory store
  const accessToken = token ?? getAccessToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    ...(options.headers as Record<string, string>),
  };

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  // Handle 204 No Content
  if (res.status === 204) {
    return undefined as T;
  }

  const body = await res.json();

  if (!res.ok) {
    const error = body as ApiError;
    throw new ApiFetchError(error.message || 'An unexpected error occurred', res.status, error);
  }

  return body as T;
}

/**
 * Custom error class for API errors.
 * Contains the parsed error body for detailed error handling.
 */
export class ApiFetchError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly body: ApiError,
  ) {
    super(message);
    this.name = 'ApiFetchError';
  }
}
