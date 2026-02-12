'use client';

import { useState, useEffect } from 'react';
import { SessionProvider, useSession } from 'next-auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { tsr } from '@/lib/tsr';
import { setAccessToken } from '@/lib/auth-token';

/**
 * Keeps the in-memory token store in sync with the NextAuth session.
 * Rendered inside SessionProvider so useSession() works.
 */
function AuthSync({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();

  useEffect(() => {
    setAccessToken((session as { accessToken?: string })?.accessToken ?? null);
  }, [session]);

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
            <tsr.ReactQueryProvider>
              <TooltipProvider>
                {children}
                <Toaster richColors closeButton />
              </TooltipProvider>
            </tsr.ReactQueryProvider>
          </QueryClientProvider>
        </AuthSync>
      </SessionProvider>
    </ThemeProvider>
  );
}
