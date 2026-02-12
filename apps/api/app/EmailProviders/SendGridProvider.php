<?php

namespace App\EmailProviders;

use App\Contracts\EmailProviderInterface;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class SendGridProvider implements EmailProviderInterface
{
    /**
     * {@inheritDoc}
     */
    public function sendMail(string $to, string $subject, string $html): void
    {
        $apiKey = config('services.sendgrid.api_key');
        $fromEmail = config('mail.from.address', 'noreply@example.com');
        $fromName = config('app.name', 'Starter Kit');

        if (!$apiKey) {
            throw new RuntimeException('SendGrid API key is not configured.');
        }

        $response = Http::withToken($apiKey, 'Bearer')
            ->post('https://api.sendgrid.com/v3/mail/send', [
                'personalizations' => [
                    [
                        'to' => [['email' => $to]],
                    ],
                ],
                'from' => [
                    'email' => $fromEmail,
                    'name' => $fromName,
                ],
                'subject' => $subject,
                'content' => [
                    [
                        'type' => 'text/html',
                        'value' => $html,
                    ],
                ],
            ]);

        if ($response->failed()) {
            throw new RuntimeException('Failed to send email via SendGrid: ' . $response->body());
        }
    }
}
