import { initContract } from '@ts-rest/core';
import { authContract } from './contracts/auth.contract';
import { usersContract } from './contracts/users.contract';

const c = initContract();

/**
 * Root API contract — single source of truth for all API routes.
 * Shared between frontend (React Query) and backend (Nest.js).
 */
export const contract = c.router(
  {
    auth: authContract,
    users: usersContract,
  },
  { pathPrefix: '/api' },
);

// Re-export everything for convenience
export * from './schemas';
export * from './contracts';
