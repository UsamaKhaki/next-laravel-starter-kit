<?php

namespace App\Repositories;

use App\Contracts\AuthRepositoryInterface;
use App\Models\User;

class AuthRepository implements AuthRepositoryInterface
{
    /**
     * {@inheritDoc}
     */
    public function findByEmail(string $email): ?User
    {
        return User::where('email', $email)->first();
    }

    /**
     * {@inheritDoc}
     */
    public function createUser(array $data): User
    {
        return User::create($data);
    }

    /**
     * {@inheritDoc}
     */
    public function updateOtp(User $user, string $otp, \DateTimeInterface $expiresAt): void
    {
        $user->update([
            'otp' => $otp,
            'otp_expires_at' => $expiresAt,
        ]);
    }

    /**
     * {@inheritDoc}
     */
    public function updatePassword(User $user, string $hashedPassword): void
    {
        $user->forceFill([
            'password' => $hashedPassword,
            'otp' => null,
            'otp_expires_at' => null,
        ])->save();
    }

    /**
     * {@inheritDoc}
     */
    public function upsertSocialUser(string $provider, string $providerId, array $data): User
    {
        return User::updateOrCreate(
            [
                'oauth_provider' => $provider,
                'oauth_provider_id' => $providerId,
            ],
            $data,
        );
    }
}
