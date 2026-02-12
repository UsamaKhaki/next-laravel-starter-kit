import { Inject, Injectable, Logger } from '@nestjs/common';
import { EMAIL_PROVIDER, EmailProvider } from './providers';

/**
 * Application-level email service.
 *
 * This is the only class the rest of the app interacts with.
 * It delegates to whichever EmailProvider is bound in the module.
 */
@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(@Inject(EMAIL_PROVIDER) private readonly provider: EmailProvider) {}

  /**
   * Send a password-reset OTP email.
   */
  async sendOtp(to: string, otp: string): Promise<boolean> {
    return this.provider.send({
      to,
      subject: 'Your Password Reset Code',
      text: `Your verification code is: ${otp}\n\nThis code expires in 10 minutes. If you did not request this, please ignore this email.`,
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 32px;">
          <h2 style="margin-bottom: 16px;">Password Reset</h2>
          <p>Your verification code is:</p>
          <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; text-align: center; padding: 24px; background: #f4f4f5; border-radius: 8px; margin: 16px 0;">
            ${otp}
          </div>
          <p style="color: #71717a; font-size: 14px;">This code expires in 10 minutes. If you did not request this, please ignore this email.</p>
        </div>
      `,
    });
  }
}
