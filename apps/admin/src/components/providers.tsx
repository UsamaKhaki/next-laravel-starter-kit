'use client';

import { useState, useEffect } from 'react';
import { SessionProvider, useSession } from 'next-auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { setAccessToken } from '@/lib/auth-token';

/**
 * Keeps the in-memory token store in sync with the NextAuth session.
 * This is a fallback for non-hook contexts. Components should prefer
 * the useAccessToken() hook for reliable token access.
 */
function AuthSync({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === 'authenticated') {
      setAccessToken((session as { accessToken?: string })?.accessToken ?? null);
    } else if (status === 'unauthenticated') {
      setAccessToken(null);
    }
  }, [session, status]);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <SessionProvider>
        <AuthSync>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              {children}
              <Toaster richColors closeButton />
            </TooltipProvider>
          </QueryClientProvider>
        </AuthSync>
      </SessionProvider>
    </ThemeProvider>
  );
}
