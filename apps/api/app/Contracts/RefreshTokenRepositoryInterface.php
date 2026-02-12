<?php

namespace App\Contracts;

use App\Models\RefreshToken;

interface RefreshTokenRepositoryInterface
{
    /**
     * Create a new refresh token for a user.
     */
    public function create(string $userId, string $hashedToken, \DateTimeInterface $expiresAt): RefreshToken;

    /**
     * Find a valid (non-revoked, non-expired) refresh token by its hash.
     */
    public function findByToken(string $hashedToken): ?RefreshToken;

    /**
     * Revoke a specific refresh token.
     */
    public function revoke(RefreshToken $token): void;

    /**
     * Revoke all refresh tokens for a user.
     */
    public function revokeAllForUser(string $userId): void;

    /**
     * Delete expired and revoked tokens (cleanup).
     */
    public function pruneExpired(): int;
}
