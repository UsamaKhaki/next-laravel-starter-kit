<?php

namespace App\Contracts;

interface EmailProviderInterface
{
    /**
     * Send an email.
     */
    public function sendMail(string $to, string $subject, string $html): void;
}
