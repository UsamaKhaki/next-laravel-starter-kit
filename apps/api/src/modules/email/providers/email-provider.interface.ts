/**
 * Email provider interface.
 *
 * Implement this interface to add a new email provider (e.g. AWS SES,
 * Postmark, Resend, etc.). Only this adapter needs to change — the
 * rest of the application is provider-agnostic.
 */
export interface EmailProvider {
  /**
   * Send an email.
   * @returns true on success, false on failure
   */
  send(options: SendEmailOptions): Promise<boolean>;
}

export interface SendEmailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

/**
 * Injection token for the email provider.
 * Bind it in the EmailModule to swap implementations.
 */
export const EMAIL_PROVIDER = 'EMAIL_PROVIDER';
