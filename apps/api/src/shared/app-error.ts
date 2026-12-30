import type { ApiErrorCode, ErrorDetail } from '@todo/schemas';

export class AppError extends Error {
  readonly statusCode: number;
  readonly code: ApiErrorCode;
  readonly details?: ErrorDetail[];

  constructor(statusCode: number, code: ApiErrorCode, message: string, details?: ErrorDetail[]) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}
