export type AppErrorCode =
  | 'DB_ERROR'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'UNKNOWN';

export class AppError extends Error {
  code: AppErrorCode;
  cause?: unknown;

  constructor(message: string, code: AppErrorCode = 'UNKNOWN', cause?: unknown) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.cause = cause;
  }
}

export function toAppError(err: unknown, message = 'Unexpected error'): AppError {
  if (err instanceof AppError) return err;
  if (err instanceof Error) return new AppError(`${message}: ${err.message}`, 'UNKNOWN', err);
  return new AppError(message, 'UNKNOWN', err);
}

export function assert(condition: any, message: string, code: AppErrorCode = 'UNKNOWN'): asserts condition {
  if (!condition) {
    throw new AppError(message, code);
  }
}
