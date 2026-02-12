'use client';

import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';
import { useAccessToken } from '@/hooks/use-access-token';
import type { UserResponse } from '@/lib/schemas';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function ProfileCard() {
  const token = useAccessToken();

  const { data, isPending, error } = useQuery({
    queryKey: ['me'],
    queryFn: () => apiFetch<UserResponse>('/api/users/me', {}, token),
    enabled: !!token, // Don't fetch until we have a token
  });

  if (isPending) {
    return (
      <Card className="max-w-md">
        <CardHeader>
          <Skeleton className="h-5 w-32" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-40" />
        </CardContent>
      </Card>
    );
  }

  if (error || !data) {
    return (
      <Card className="max-w-md">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">
            Unable to load profile. Make sure the API is running and you&apos;re authenticated.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Profile Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Name</p>
          <p className="text-lg font-semibold">{data.name || '—'}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Email</p>
          <p className="text-lg">{data.email}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Member since</p>
          <p className="text-sm">{new Date(data.createdAt).toLocaleDateString()}</p>
        </div>
      </CardContent>
    </Card>
  );
}
