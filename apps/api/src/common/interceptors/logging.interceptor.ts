import {
  type NestInterceptor,
  type ExecutionContext,
  type CallHandler,
  Injectable,
  Logger,
} from '@nestjs/common';
import { type Observable, tap } from 'rxjs';

/**
 * Logs incoming requests and their response times.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;
    const now = Date.now();

    return next.handle().pipe(
      tap(() => {
        const response = context.switchToHttp().getResponse();
        const statusCode = response.statusCode;
        const elapsed = Date.now() - now;
        this.logger.log(`${method} ${url} ${statusCode} - ${elapsed}ms`);
      }),
    );
  }
}
