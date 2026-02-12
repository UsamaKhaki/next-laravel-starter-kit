import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import sgMail from '@sendgrid/mail';
import { EmailProvider, SendEmailOptions } from './email-provider.interface';

/**
 * SendGrid implementation of EmailProvider.
 *
 * To swap to another provider (e.g. AWS SES, Resend):
 *   1. Create a new class implementing EmailProvider.
 *   2. Change the provider binding in EmailModule.
 * That's it — nothing else changes.
 */
@Injectable()
export class SendGridProvider implements EmailProvider {
  private readonly logger = new Logger(SendGridProvider.name);
  private readonly from: string;

  constructor(private readonly config: ConfigService) {
    const apiKey = this.config.getOrThrow<string>('SENDGRID_API_KEY');
    sgMail.setApiKey(apiKey);
    this.from = this.config.get<string>('SENDGRID_FROM_EMAIL', 'noreply@example.com');
  }

  async send(options: SendEmailOptions): Promise<boolean> {
    try {
      const msg = {
        to: options.to,
        from: this.from,
        subject: options.subject,
        text: options.text ?? options.subject,
        html: options.html,
      };

      await sgMail.send(msg);
      this.logger.log(`Email sent to ${options.to}`);
      return true;
    } catch (error) {
      this.logger.error(`Failed to send email to ${options.to}`, error);
      return false;
    }
  }
}
