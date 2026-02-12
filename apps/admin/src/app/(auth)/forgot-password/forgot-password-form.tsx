'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import { ForgotPasswordSchema, VerifyOtpSchema, ResetPasswordSchema } from '@/lib/schemas';
import { apiFetch, ApiFetchError } from '@/lib/api-client';
import type { MessageResponse } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { InputField } from '@/components/form-fields';

type Step = 'email' | 'otp' | 'reset';

// Extend reset schema with confirmPassword + refine
const ResetFormSchema = ResetPasswordSchema.extend({
  confirmPassword: z.string().min(8, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type ForgotPasswordValues = z.infer<typeof ForgotPasswordSchema>;
type VerifyOtpValues = z.infer<typeof VerifyOtpSchema>;
type ResetFormValues = z.infer<typeof ResetFormSchema>;

export function ForgotPasswordForm() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);

  // ─── Step 1 Form ───────────────────────────────────────────
  const emailForm = useForm<ForgotPasswordValues>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: { email: '' },
  });

  // ─── Step 2 Form ───────────────────────────────────────────
  const otpForm = useForm<VerifyOtpValues>({
    resolver: zodResolver(VerifyOtpSchema),
    defaultValues: { email: '', otp: '' },
  });

  // ─── Step 3 Form ───────────────────────────────────────────
  const resetForm = useForm<ResetFormValues>({
    resolver: zodResolver(ResetFormSchema),
    defaultValues: { email: '', otp: '', password: '', confirmPassword: '' },
  });

  // ─── Mutations ─────────────────────────────────────────────
  const handleMutationError = (err: Error) => {
    if (err instanceof ApiFetchError) {
      setError(err.message);
    } else {
      setError('Something went wrong. Please try again.');
    }
  };

  const forgotPasswordMutation = useMutation({
    mutationFn: (data: { email: string }) =>
      apiFetch<MessageResponse>('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onError: handleMutationError,
  });

  const verifyOtpMutation = useMutation({
    mutationFn: (data: { email: string; otp: string }) =>
      apiFetch<MessageResponse>('/api/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onError: handleMutationError,
  });

  const resetPasswordMutation = useMutation({
    mutationFn: (data: { email: string; otp: string; password: string }) =>
      apiFetch<MessageResponse>('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onError: handleMutationError,
  });

  const isLoading =
    forgotPasswordMutation.isPending ||
    verifyOtpMutation.isPending ||
    resetPasswordMutation.isPending;

  // ─── Handlers ──────────────────────────────────────────────
  function handleSendOtp(data: ForgotPasswordValues) {
    setError(null);
    setEmail(data.email);

    forgotPasswordMutation.mutate(
      { email: data.email },
      {
        onSuccess: () => {
          toast.success('A verification code has been sent to your email.');
          otpForm.setValue('email', data.email);
          setStep('otp');
        },
      },
    );
  }

  function handleVerifyOtp(data: VerifyOtpValues) {
    setError(null);
    setOtp(data.otp);

    verifyOtpMutation.mutate(
      { email, otp: data.otp },
      {
        onSuccess: () => {
          toast.success('Code verified! Set your new password.');
          resetForm.setValue('email', email);
          resetForm.setValue('otp', data.otp);
          setStep('reset');
        },
      },
    );
  }

  function handleResetPassword(data: ResetFormValues) {
    setError(null);

    resetPasswordMutation.mutate(
      { email, otp, password: data.password },
      {
        onSuccess: () => {
          toast.success('Password reset successfully! Redirecting to login...');
          setTimeout(() => {
            window.location.href = '/login';
          }, 2000);
        },
      },
    );
  }

  function handleResendOtp() {
    setError(null);
    forgotPasswordMutation.mutate(
      { email },
      {
        onSuccess: () => {
          toast.success('A new code has been sent to your email.');
        },
      },
    );
  }

  return (
    <div className="space-y-4">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <StepDot active={step === 'email'} completed={step !== 'email'} label="1" />
        <div className="h-px w-8 bg-border" />
        <StepDot active={step === 'otp'} completed={step === 'reset'} label="2" />
        <div className="h-px w-8 bg-border" />
        <StepDot active={step === 'reset'} completed={false} label="3" />
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* ─── Step 1: Email ─────────────────────────────────── */}
      {step === 'email' && (
        <FormProvider {...emailForm}>
          <form onSubmit={emailForm.handleSubmit(handleSendOtp)} className="space-y-4">
            <InputField
              name="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Sending...' : 'Send verification code'}
            </Button>
          </form>
        </FormProvider>
      )}

      {/* ─── Step 2: OTP ───────────────────────────────────── */}
      {step === 'otp' && (
        <FormProvider {...otpForm}>
          <form onSubmit={otpForm.handleSubmit(handleVerifyOtp)} className="space-y-4">
            <InputField
              name="otp"
              label="Verification Code"
              placeholder="000000"
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
              description={`Enter the 6-digit code sent to ${email}`}
              className="[&_input]:text-center [&_input]:tracking-[0.5em] [&_input]:font-mono"
            />

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || otpForm.watch('otp').length !== 6}
            >
              {isLoading ? 'Verifying...' : 'Verify code'}
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={handleResendOtp}
              disabled={isLoading}
            >
              Didn&apos;t receive the code? Resend
            </Button>
          </form>
        </FormProvider>
      )}

      {/* ─── Step 3: New Password ──────────────────────────── */}
      {step === 'reset' && (
        <FormProvider {...resetForm}>
          <form onSubmit={resetForm.handleSubmit(handleResetPassword)} className="space-y-4">
            <InputField
              name="password"
              label="New Password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
            />

            <InputField
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Resetting...' : 'Reset password'}
            </Button>
          </form>
        </FormProvider>
      )}

      <p className="text-center text-sm text-muted-foreground">
        Remember your password?{' '}
        <Link href="/login" className="font-medium text-foreground underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

function StepDot({
  active,
  completed,
  label,
}: {
  active: boolean;
  completed: boolean;
  label: string;
}) {
  return (
    <div
      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-colors ${
        active
          ? 'bg-primary text-primary-foreground'
          : completed
            ? 'bg-primary/20 text-primary'
            : 'bg-muted text-muted-foreground'
      }`}
    >
      {completed ? '✓' : label}
    </div>
  );
}
