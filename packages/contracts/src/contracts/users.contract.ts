import { initContract } from '@ts-rest/core';
import { z } from 'zod';
import {
  UserSchema,
  UpdateUserSchema,
  PaginationQuerySchema,
  PaginatedResponseSchema,
  MessageSchema,
} from '../schemas';

const c = initContract();

export const usersContract = c.router(
  {
    getMe: {
      method: 'GET',
      path: '/me',
      responses: {
        200: UserSchema,
        401: MessageSchema,
      },
      summary: 'Get current authenticated user',
    },
    getUsers: {
      method: 'GET',
      path: '/',
      query: PaginationQuerySchema,
      responses: {
        200: PaginatedResponseSchema(UserSchema),
      },
      summary: 'Get paginated list of users',
    },
    getUser: {
      method: 'GET',
      path: '/:id',
      pathParams: z.object({ id: z.string().uuid() }),
      responses: {
        200: UserSchema,
        404: MessageSchema,
      },
      summary: 'Get a user by ID',
    },
    updateUser: {
      method: 'PATCH',
      path: '/:id',
      pathParams: z.object({ id: z.string().uuid() }),
      body: UpdateUserSchema,
      responses: {
        200: UserSchema,
        404: MessageSchema,
      },
      summary: 'Update a user',
    },
    deleteUser: {
      method: 'DELETE',
      path: '/:id',
      pathParams: z.object({ id: z.string().uuid() }),
      body: z.object({}),
      responses: {
        200: MessageSchema,
        404: MessageSchema,
      },
      summary: 'Delete a user',
    },
  },
  { pathPrefix: '/users' },
);
