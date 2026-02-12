import { initTsrReactQuery } from '@ts-rest/react-query/v5';
import { contract } from '@repo/contracts';
import { getAccessToken } from './auth-token';

/**
 * ts-rest React Query client.
 * Auto-generates typed hooks from the API contract.
 *
 * Usage:
 *   const { data } = tsr.users.getMe.useQuery({ queryKey: ['me'] });
 *   const { mutate } = tsr.auth.login.useMutation();
 */
export const tsr = initTsrReactQuery(contract, {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003',
  baseHeaders: {
    Authorization: () => {
      const token = getAccessToken();
      return token ? `Bearer ${token}` : '';
    },
  },
});
