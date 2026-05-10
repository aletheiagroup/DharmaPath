import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { AuthenticatedRequest } from './auth';
import { TraceableRequest } from './requestId';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  // Skip noisy logs for health checks
  if (req.url === '/health') {
    return next();
  }

  const start = process.hrtime();
  const { method, url } = req;

  res.on('finish', () => {
    const diff = process.hrtime(start);
    const duration = Number((diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2));
    const status = res.statusCode;
    
    // Safely extract context
    const requestId = (req as TraceableRequest).id;
    const userId = (req as AuthenticatedRequest).userId || 'guest';

    const logContext = {
      requestId,
      userId,
      method,
      url,
      status,
      duration: `${duration}ms`,
    };

    const message = `${method} ${url} ${status} - ${duration}ms`;

    if (status >= 500) {
      logger.error(message, logContext);
    } else if (status >= 400) {
      logger.warn(message, logContext);
    } else {
      logger.info(message, logContext);
    }
  });

  next();
};
