import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';
import { generateOpenApi } from '@ts-rest/open-api';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { contract } from '@repo/contracts';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ─── Security ────────────────────────────────────────────
  app.use(helmet());
  app.enableCors({
    origin: process.env.CORS_ORIGINS?.split(',') || [
      'http://localhost:3001',
      'http://localhost:3002',
    ],
    credentials: true,
  });

  // ─── Global Filters & Interceptors ───────────────────────
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new LoggingInterceptor());

  // ─── Swagger (generated from ts-rest contract) ───────────
  const openApiDocument = generateOpenApi(
    contract,
    {
      info: {
        title: 'Next-Nest Starter Kit API',
        version: '1.0.0',
        description: 'API documentation generated from ts-rest contracts',
      },
    },
    { setOperationId: true },
  );
  SwaggerModule.setup('docs', app, openApiDocument);

  // ─── Start ───────────────────────────────────────────────
  const port = process.env.PORT || 3003;
  await app.listen(port);
  console.log(`🚀 API running on http://localhost:${port}`);
  console.log(`📚 Swagger docs at http://localhost:${port}/docs`);
}

bootstrap();
