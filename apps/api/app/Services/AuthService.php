<?php

namespace App\Services;

use App\Contracts\AuthRepositoryInterface;
use App\Contracts\AuthServiceInterface;
use App\Contracts\EmailServiceInterface;
use App\Contracts\RefreshTokenRepositoryInterface;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Laravel\Socialite\Facades\Socialite;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class AuthService implements AuthServiceInterface
{
    public function __construct(
        private readonly AuthRepositoryInterface $authRepository,
        private readonly RefreshTokenRepositoryInterface $refreshTokenRepository,
        private readonly EmailServiceInterface $emailService,
    ) {}

    /**
     * {@inheritDoc}
     */
    public function register(array $data): array
    {
        $existing = $this->authRepository->findByEmail($data['email']);
        if ($existing) {
            throw ValidationException::withMessages([
                'email' => ['A user with this email already exists.'],
            ]);
        }

        $user = $this->authRepository->createUser([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'], // Hashed by model cast
        ]);

        return $this->generateTokenResponse($user);
    }

    /**
     * {@inheritDoc}
     */
    public function login(array $data): array
    {
        $user = $this->authRepository->findByEmail($data['email']);

        if (!$user || !$user->password || !Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Invalid email or password.'],
            ]);
        }

        return $this->generateTokenResponse($user);
    }

    /**
     * {@inheritDoc}
     */
    public function refresh(string $refreshToken): array
    {
        $hashedToken = hash('sha256', $refreshToken);
        $tokenRecord = $this->refreshTokenRepository->findByToken($hashedToken);

        if (!$tokenRecord || !$tokenRecord->isValid()) {
            throw ValidationException::withMessages([
                'refreshToken' => ['Invalid or expired refresh token.'],
            ]);
        }

        // Revoke the old token (rotation)
        $this->refreshTokenRepository->revoke($tokenRecord);

        $user = $tokenRecord->user;

        return $this->generateTokenResponse($user);
    }

    /**
     * {@inheritDoc}
     */
    public function forgotPassword(array $data): void
    {
        $user = $this->authRepository->findByEmail($data['email']);

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['No user found with this email address.'],
            ]);
        }

        $otp = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $expiresAt = now()->addMinutes(10);

        $this->authRepository->updateOtp($user, $otp, $expiresAt);
        $this->emailService->sendOtpEmail($user->email, $otp);
    }

    /**
     * {@inheritDoc}
     */
    public function verifyOtp(array $data): void
    {
        $user = $this->authRepository->findByEmail($data['email']);

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['No user found with this email address.'],
            ]);
        }

        $this->validateOtp($user, $data['otp']);
    }

    /**
     * {@inheritDoc}
     */
    public function resetPassword(array $data): void
    {
        $user = $this->authRepository->findByEmail($data['email']);

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['No user found with this email address.'],
            ]);
        }

        $this->validateOtp($user, $data['otp']);

        $this->authRepository->updatePassword($user, Hash::make($data['password']));
    }

    /**
     * {@inheritDoc}
     */
    public function socialLogin(array $data): array
    {
        $provider = $data['provider'];
        $accessToken = $data['accessToken'];

        $socialUser = Socialite::driver($provider)->userFromToken($accessToken);

        $user = $this->authRepository->upsertSocialUser($provider, $socialUser->getId(), [
            'name' => $socialUser->getName(),
            'email' => $socialUser->getEmail(),
            'email_verified_at' => now(),
        ]);

        return $this->generateTokenResponse($user);
    }

    /**
     * {@inheritDoc}
     */
    public function logout(string $refreshToken): void
    {
        $hashedToken = hash('sha256', $refreshToken);
        $tokenRecord = $this->refreshTokenRepository->findByToken($hashedToken);

        if ($tokenRecord) {
            $this->refreshTokenRepository->revoke($tokenRecord);
        }
    }

    /**
     * Validate an OTP for a user.
     */
    private function validateOtp(\App\Models\User $user, string $otp): void
    {
        if (!$user->otp || $user->otp !== $otp) {
            throw ValidationException::withMessages([
                'otp' => ['Invalid OTP code.'],
            ]);
        }

        if (!$user->otp_expires_at || $user->otp_expires_at->isPast()) {
            throw ValidationException::withMessages([
                'otp' => ['OTP has expired. Please request a new one.'],
            ]);
        }
    }

    /**
     * Generate access + refresh token response for a user.
     *
     * @return array<string, mixed>
     */
    private function generateTokenResponse(\App\Models\User $user): array
    {
        $accessToken = JWTAuth::fromUser($user);

        $rawRefreshToken = bin2hex(random_bytes(32));
        $hashedRefreshToken = hash('sha256', $rawRefreshToken);

        $refreshTtlMinutes = (int) config('jwt.refresh_ttl', 10080);

        $this->refreshTokenRepository->create(
            $user->id,
            $hashedRefreshToken,
            now()->addMinutes($refreshTtlMinutes),
        );

        return [
            'user' => $this->formatUser($user),
            'accessToken' => $accessToken,
            'refreshToken' => $rawRefreshToken,
        ];
    }

    /**
     * Format a user for API response.
     *
     * @return array<string, mixed>
     */
    private function formatUser(\App\Models\User $user): array
    {
        return [
            'id' => $user->id,
            'email' => $user->email,
            'name' => $user->name,
            'role' => $user->role->value,
        ];
    }
}
