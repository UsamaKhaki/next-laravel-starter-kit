import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { EMAIL_PROVIDER, SendGridProvider } from './providers';

/**
 * Email module with pluggable provider.
 *
 * To switch from SendGrid to another provider:
 *   1. Create a new provider class implementing EmailProvider.
 *   2. Change `useClass: SendGridProvider` → `useClass: YourNewProvider`.
 * Everything else stays the same.
 */
@Module({
  providers: [
    {
      provide: EMAIL_PROVIDER,
      useClass: SendGridProvider,
    },
    EmailService,
  ],
  exports: [EmailService],
})
export class EmailModule {}
