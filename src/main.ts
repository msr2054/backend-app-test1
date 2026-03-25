import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { randomUUID } from 'crypto';

// ✅ Import interceptor
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ==============================
  // 🔹 Correlation ID Middleware
  // ==============================
  app.use((req: any, res: any, next: any) => {
    const correlationId =
      req.headers['x-correlation-id'] || randomUUID();

    req.correlationId = correlationId;

    res.setHeader('x-correlation-id', correlationId);

    next();
  });

  // ==============================
  // 🔹 Global Interceptor (Logging + Timing)
  // ==============================
  app.useGlobalInterceptors(new LoggingInterceptor());

  // ==============================
  // 🔹 Global Validation
  // ==============================
  app.useGlobalPipes(new ValidationPipe());

  // ==============================
  // 🔹 Start Server
  // ==============================
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`🚀 Server running on port ${port}`);
}

bootstrap();