import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'node:crypto';

export interface TraceableRequest extends Request {
  id: string;
}

export const requestId = (req: Request, res: Response, next: NextFunction) => {
  const id = (req.headers['x-request-id'] as string) || randomUUID();
  
  // Attach to request object
  (req as TraceableRequest).id = id;
  
  // Return in response headers
  res.setHeader('x-request-id', id);
  
  next();
};
