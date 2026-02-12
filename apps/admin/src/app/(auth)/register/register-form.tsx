'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { RegisterSchema } from '@/lib/schemas';
import { apiFetch, ApiFetchError } from '@/lib/api-client';
import type { AuthResponse } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { InputField } from '@/components/form-fields';
import { GoogleIcon } from '@/components/icons';

type RegisterValues = z.infer<typeof RegisterSchema>;

export function RegisterForm() {
  const [error, setError] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const form = useForm<RegisterValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const registerMutation = useMutation({
    mutationFn: (data: RegisterValues) =>
      apiFetch<AuthResponse>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onError: (err) => {
      if (err instanceof ApiFetchError) {
        setError(err.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
    },
  });

  function onSubmit(data: RegisterValues) {
    setError(null);

    registerMutation.mutate(data, {
      onSuccess: async () => {
        const result = await signIn('credentials', {
          email: data.email,
          password: data.password,
          redirect: false,
        });

        if (result?.error) {
          window.location.href = '/login';
        } else {
          window.location.href = '/dashboard';
        }
      },
    });
  }

  async function handleGoogleSignIn() {
    setIsGoogleLoading(true);
    await signIn('google', { callbackUrl: '/dashboard' });
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Google Sign Up */}
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={handleGoogleSignIn}
        disabled={isGoogleLoading}
      >
        <GoogleIcon />
        {isGoogleLoading ? 'Redirecting...' : 'Continue with Google'}
      </Button>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
        </div>
      </div>

      {/* Email/Password Form */}
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <InputField name="name" label="Name" placeholder="John Doe" autoComplete="name" />

          <InputField
            name="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />

          <InputField
            name="password"
            label="Password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
          />

          <Button
            type="submit"
            className="w-full"
            disabled={registerMutation.isPending || form.formState.isSubmitting}
          >
            {registerMutation.isPending ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
      </FormProvider>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-foreground underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
