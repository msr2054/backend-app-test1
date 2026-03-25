import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req: any = context.switchToHttp().getRequest();

    const correlationId = req.correlationId || 'no-id';
    const method = req.method;
    const url = req.url;

    // ==============================
    // 🔹 Start Time
    // ==============================
    const startTime = Date.now();

    const startTimestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    });

    console.log(
      JSON.stringify({
        correlationId,
        type: 'REQUEST_START',
        method,
        url,
        timestamp: startTimestamp,
      }),
    );

    return next.handle().pipe(
      tap(() => {
        // ==============================
        // 🔹 End Time
        // ==============================
        const endTime = Date.now();
        const duration = endTime - startTime;

        const endTimestamp = new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
        });

        console.log(
          JSON.stringify({
            correlationId,
            type: 'REQUEST_END',
            method,
            url,
            duration: `${duration}ms`,
            timestamp: endTimestamp,
          }),
        );
      }),
    );
  }
}