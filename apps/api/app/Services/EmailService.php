<?php

namespace App\Services;

use App\Contracts\EmailProviderInterface;
use App\Contracts\EmailServiceInterface;

class EmailService implements EmailServiceInterface
{
    public function __construct(
        private readonly EmailProviderInterface $emailProvider,
    ) {}

    /**
     * {@inheritDoc}
     */
    public function sendOtpEmail(string $email, string $otp): void
    {
        $subject = 'Your Password Reset Code';

        $html = $this->buildOtpEmailHtml($otp);

        $this->emailProvider->sendMail($email, $subject, $html);
    }

    /**
     * Build the HTML content for the OTP email.
     */
    private function buildOtpEmailHtml(string $otp): string
    {
        $appName = config('app.name', 'Starter Kit');

        return <<<HTML
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
            <div style="background-color: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <h1 style="color: #333; font-size: 24px; margin-bottom: 20px; text-align: center;">
                    Password Reset Code
                </h1>
                <p style="color: #666; font-size: 16px; line-height: 1.5; margin-bottom: 30px; text-align: center;">
                    You requested a password reset for your {$appName} account. Use the following code to reset your password:
                </p>
                <div style="background-color: #f8f9fa; border-radius: 8px; padding: 20px; text-align: center; margin-bottom: 30px;">
                    <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #333;">
                        {$otp}
                    </span>
                </div>
                <p style="color: #999; font-size: 14px; text-align: center; margin-bottom: 0;">
                    This code will expire in 10 minutes. If you didn't request this, please ignore this email.
                </p>
            </div>
        </body>
        </html>
        HTML;
    }
}
