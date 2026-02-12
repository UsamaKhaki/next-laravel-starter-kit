import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3003';

/**
 * NextAuth v5 (Auth.js) configuration.
 *
 * Providers:
 *   - Google OAuth — social login via Laravel Socialite
 *   - Credentials — email/password via Laravel API
 *
 * The session strategy is JWT. On sign-in, we store the backend
 * tokens (from Credentials or Google social-login) in the JWT,
 * then expose them in the session for client components.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          if (!res.ok) {
            return null;
          }

          const data = await res.json();

          // Return user object — stored in the JWT
          return {
            id: data.user?.id || (credentials.email as string),
            email: data.user?.email || (credentials.email as string),
            name: data.user?.name || null,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user, account }) {
      // Initial sign-in with Credentials
      if (user && account?.provider === 'credentials') {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.accessToken = (user as { accessToken?: string }).accessToken;
        token.refreshToken = (user as { refreshToken?: string }).refreshToken;
        token.accessTokenExpiry = Date.now() + 14 * 60 * 1000; // 14 min
        token.provider = 'credentials';
        return token;
      }

      // Initial sign-in with Google — call Laravel social-login endpoint
      if (account?.provider === 'google' && account.access_token) {
        try {
          const res = await fetch(`${BACKEND_URL}/api/auth/social-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              provider: 'google',
              accessToken: account.access_token,
            }),
          });

          if (res.ok) {
            const data = await res.json();

            token.id = data.user?.id;
            token.email = data.user?.email;
            token.name = data.user?.name;
            token.accessToken = data.accessToken;
            token.refreshToken = data.refreshToken;
            token.accessTokenExpiry = Date.now() + 14 * 60 * 1000; // 14 min
            token.provider = 'google';
          }
        } catch {
          // If social-login fails, still store basic info from Google
          token.id = user?.id;
          token.email = user?.email;
          token.name = user?.name;
          token.provider = 'google';
        }
        return token;
      }

      // On subsequent requests, try to refresh if access token may be expired
      // JWT TTL is 15 minutes — refresh proactively at 14 minutes
      const accessTokenExpiry = token.accessTokenExpiry as number | undefined;
      if (accessTokenExpiry && Date.now() >= accessTokenExpiry && token.refreshToken) {
        return await refreshAccessToken(token);
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }
      // Expose accessToken to the client (for API calls)
      session.accessToken = token.accessToken as string;
      return session;
    },
    async authorized({ auth }) {
      return !!auth?.user;
    },
  },
});

/**
 * Attempt to refresh the access token using the stored refresh token.
 * If refresh fails, clear the tokens so the user is prompted to re-authenticate.
 */
async function refreshAccessToken(
  token: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        refreshToken: token.refreshToken,
      }),
    });

    if (!res.ok) {
      // Refresh token is invalid/expired — clear tokens
      return {
        ...token,
        accessToken: undefined,
        refreshToken: undefined,
        error: 'RefreshTokenError',
      };
    }

    const data = await res.json();

    return {
      ...token,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken, // Rotated refresh token
      accessTokenExpiry: Date.now() + 14 * 60 * 1000, // 14 min
    };
  } catch {
    return {
      ...token,
      accessToken: undefined,
      refreshToken: undefined,
      error: 'RefreshTokenError',
    };
  }
}
