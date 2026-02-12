/**
 * Simple in-memory token store.
 *
 * The <AuthSync /> component (rendered inside Providers) keeps this
 * in sync with the NextAuth session.  The ts-rest client reads from
 * here via a function-based `baseHeaders` so every outgoing request
 * includes the `Authorization: Bearer <token>` header automatically.
 */

let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function getAccessToken(): string | null {
  return accessToken;
}
