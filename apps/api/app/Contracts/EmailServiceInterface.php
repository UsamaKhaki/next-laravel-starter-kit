<?php

namespace App\Contracts;

interface EmailServiceInterface
{
    /**
     * Send an OTP email to the given address.
     */
    public function sendOtpEmail(string $email, string $otp): void;
}
