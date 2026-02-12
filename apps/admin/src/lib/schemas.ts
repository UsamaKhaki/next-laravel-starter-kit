import { z } from 'zod';

// ──────────────────────────────────────────────
// Auth Schemas
// ──────────────────────────────────────────────

export const LoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const RegisterSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const VerifyOtpSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6, 'Code must be 6 digits'),
});

export const ResetPasswordSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

// ──────────────────────────────────────────────
// Type exports
// ──────────────────────────────────────────────

export type LoginValues = z.infer<typeof LoginSchema>;
export type RegisterValues = z.infer<typeof RegisterSchema>;
export type ForgotPasswordValues = z.infer<typeof ForgotPasswordSchema>;
export type VerifyOtpValues = z.infer<typeof VerifyOtpSchema>;
export type ResetPasswordValues = z.infer<typeof ResetPasswordSchema>;

// ──────────────────────────────────────────────
// Response Types
// ──────────────────────────────────────────────

export interface ApiUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  message: string;
  statusCode: number;
  data: {
    user: ApiUser;
    accessToken: string;
    refreshToken: string;
  };
}

export interface MessageResponse {
  message: string;
  statusCode: number;
}

export interface UserResponse {
  message: string;
  statusCode: number;
  data: ApiUser;
}

export interface PaginatedUsersResponse {
  message: string;
  statusCode: number;
  data: {
    data: ApiUser[];
    meta: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
  errors?: Record<string, string[]>;
}
