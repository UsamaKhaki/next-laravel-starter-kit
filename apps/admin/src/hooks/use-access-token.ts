'use client';

import { useSession } from 'next-auth/react';

/**
 * Returns the Laravel JWT access token from the NextAuth session.
 *
 * Use this in components that need to make authenticated API calls.
 * The token is `null` until the session is loaded, so queries should
 * use `enabled: !!token` to avoid sending unauthenticated requests.
 */
export function useAccessToken(): string | null {
  const { data: session } = useSession();
  return (session as { accessToken?: string } | null)?.accessToken ?? null;
}
