<?php

namespace App\Repositories;

use App\Contracts\RefreshTokenRepositoryInterface;
use App\Models\RefreshToken;

class RefreshTokenRepository implements RefreshTokenRepositoryInterface
{
    /**
     * {@inheritDoc}
     */
    public function create(string $userId, string $hashedToken, \DateTimeInterface $expiresAt): RefreshToken
    {
        return RefreshToken::create([
            'user_id' => $userId,
            'token' => $hashedToken,
            'expires_at' => $expiresAt,
        ]);
    }

    /**
     * {@inheritDoc}
     */
    public function findByToken(string $hashedToken): ?RefreshToken
    {
        return RefreshToken::where('token', $hashedToken)
            ->whereNull('revoked_at')
            ->where('expires_at', '>', now())
            ->first();
    }

    /**
     * {@inheritDoc}
     */
    public function revoke(RefreshToken $token): void
    {
        $token->update(['revoked_at' => now()]);
    }

    /**
     * {@inheritDoc}
     */
    public function revokeAllForUser(string $userId): void
    {
        RefreshToken::where('user_id', $userId)
            ->whereNull('revoked_at')
            ->update(['revoked_at' => now()]);
    }

    /**
     * {@inheritDoc}
     */
    public function pruneExpired(): int
    {
        return RefreshToken::where(function ($query) {
            $query->where('expires_at', '<', now())
                ->orWhereNotNull('revoked_at');
        })->delete();
    }
}
