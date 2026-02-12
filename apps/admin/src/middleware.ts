export { auth as middleware } from '@/auth';

export const config = {
  matcher: [
    // Protect all routes except public ones
    '/((?!api/auth|login|register|forgot-password|_next/static|_next/image|favicon.ico).*)',
  ],
};
