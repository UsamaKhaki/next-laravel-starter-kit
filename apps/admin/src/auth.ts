import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';

/**
 * NextAuth v5 (Auth.js) configuration.
 *
 * Providers:
 *   - Google OAuth — social login
 *   - Credentials — email/password via backend API
 *
 * The session strategy is JWT. On sign-in, we store the backend
 * tokens (from Credentials) or the user info (from Google) in the JWT,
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
          const res = await fetch(
            `${process.env.BACKEND_URL || 'http://localhost:3003'}/api/auth/login`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            },
          );

          if (!res.ok) {
            return null;
          }

          const data = await res.json();

          // Return user object — stored in the JWT
          return {
            id: data.user?.id || (credentials.email as string),
            email: credentials.email as string,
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
      // Initial sign-in
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
      }

      // Store backend tokens from Credentials provider
      if (account?.provider === 'credentials' && user) {
        token.accessToken = (user as { accessToken?: string }).accessToken;
        token.refreshToken = (user as { refreshToken?: string }).refreshToken;
      }

      // Store Google tokens
      if (account?.provider === 'google') {
        token.provider = 'google';
        token.accessToken = account.access_token;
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
      (session as { accessToken?: string }).accessToken = token.accessToken as string;
      return session;
    },
    async authorized({ auth }) {
      return !!auth?.user;
    },
  },
});
