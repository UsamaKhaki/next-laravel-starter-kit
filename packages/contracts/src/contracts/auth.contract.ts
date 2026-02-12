import { initContract } from '@ts-rest/core';
import {
  LoginSchema,
  RegisterSchema,
  TokenResponseSchema,
  RefreshTokenSchema,
  ForgotPasswordSchema,
  VerifyOtpSchema,
  ResetPasswordSchema,
  MessageSchema,
  UserSchema,
} from '../schemas';

const c = initContract();

export const authContract = c.router(
  {
    login: {
      method: 'POST',
      path: '/login',
      body: LoginSchema,
      responses: {
        200: TokenResponseSchema,
        401: MessageSchema,
      },
      summary: 'Login with email and password',
    },
    register: {
      method: 'POST',
      path: '/register',
      body: RegisterSchema,
      responses: {
        201: UserSchema,
        409: MessageSchema,
      },
      summary: 'Register a new user',
    },
    refreshToken: {
      method: 'POST',
      path: '/refresh',
      body: RefreshTokenSchema,
      responses: {
        200: TokenResponseSchema,
        401: MessageSchema,
      },
      summary: 'Refresh access token',
    },
    forgotPassword: {
      method: 'POST',
      path: '/forgot-password',
      body: ForgotPasswordSchema,
      responses: {
        200: MessageSchema,
        404: MessageSchema,
      },
      summary: 'Send OTP to email for password reset',
    },
    verifyOtp: {
      method: 'POST',
      path: '/verify-otp',
      body: VerifyOtpSchema,
      responses: {
        200: MessageSchema,
        400: MessageSchema,
      },
      summary: 'Verify OTP code',
    },
    resetPassword: {
      method: 'POST',
      path: '/reset-password',
      body: ResetPasswordSchema,
      responses: {
        200: MessageSchema,
        400: MessageSchema,
      },
      summary: 'Reset password with verified OTP',
    },
  },
  { pathPrefix: '/auth' },
);
