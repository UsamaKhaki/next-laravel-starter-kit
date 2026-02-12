<?php

namespace App\Contracts;

interface AuthServiceInterface
{
    /**
     * Register a new user and return tokens.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function register(array $data): array;

    /**
     * Authenticate a user and return tokens.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function login(array $data): array;

    /**
     * Refresh an access token using a refresh token.
     *
     * @return array<string, mixed>
     */
    public function refresh(string $refreshToken): array;

    /**
     * Send a forgot-password OTP email.
     *
     * @param  array<string, mixed>  $data
     */
    public function forgotPassword(array $data): void;

    /**
     * Verify an OTP code.
     *
     * @param  array<string, mixed>  $data
     */
    public function verifyOtp(array $data): void;

    /**
     * Reset a user's password using a verified OTP.
     *
     * @param  array<string, mixed>  $data
     */
    public function resetPassword(array $data): void;

    /**
     * Authenticate via a social provider (Google) and return tokens.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function socialLogin(array $data): array;

    /**
     * Logout by revoking the given refresh token.
     */
    public function logout(string $refreshToken): void;
}
