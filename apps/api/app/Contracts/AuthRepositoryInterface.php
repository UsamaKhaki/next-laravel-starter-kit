<?php

namespace App\Contracts;

use App\Models\User;

interface AuthRepositoryInterface
{
    /**
     * Find a user by email address.
     */
    public function findByEmail(string $email): ?User;

    /**
     * Create a new user.
     *
     * @param  array<string, mixed>  $data
     */
    public function createUser(array $data): User;

    /**
     * Update OTP fields on a user.
     */
    public function updateOtp(User $user, string $otp, \DateTimeInterface $expiresAt): void;

    /**
     * Clear OTP fields and update the password.
     */
    public function updatePassword(User $user, string $hashedPassword): void;

    /**
     * Find or create a user from an OAuth provider.
     *
     * @param  array<string, mixed>  $data
     */
    public function upsertSocialUser(string $provider, string $providerId, array $data): User;
}
