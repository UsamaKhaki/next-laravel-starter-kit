import { z } from 'zod';

// ─── Common Schemas ──────────────────────────────────────────

export const MessageSchema = z.object({
  message: z.string(),
});

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    data: z.array(itemSchema),
    meta: z.object({
      total: z.number(),
      page: z.number(),
      limit: z.number(),
      totalPages: z.number(),
    }),
  });

// ─── Inferred Types ──────────────────────────────────────────

export type Message = z.infer<typeof MessageSchema>;
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;
