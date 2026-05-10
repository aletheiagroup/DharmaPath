import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/appError';
import { logger } from '../utils/logger';
import { TraceableRequest } from './requestId';
import { AuthenticatedRequest } from './auth';

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const isProd = process.env.NODE_ENV === 'production';

  const logContext = {
    requestId: (req as TraceableRequest).id,
    userId: (req as AuthenticatedRequest).userId || 'guest',
    method: req.method,
    url: req.url,
    statusCode,
    stack: !isProd ? err.stack : undefined,
  };

  if (statusCode >= 500) {
    logger.error(err.message, logContext);
  } else {
    logger.warn(err.message, logContext);
  }

  return res.status(statusCode).json({
    success: false,
    error: err instanceof AppError || !isProd ? err.message : 'An internal server error occurred',
  });
};
